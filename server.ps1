param(
    [int]$Port = 8085,
    [string]$Root = $PSScriptRoot
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$rootFullPath = [System.IO.Path]::GetFullPath($Root).TrimEnd('\', '/')
$rootPrefix = $rootFullPath + [System.IO.Path]::DirectorySeparatorChar
$dataDir = Join-Path $rootFullPath 'data'
$inquiriesPath = Join-Path $dataDir 'inquiries.json'

$mimeTypes = @{
    '.html' = 'text/html; charset=utf-8'
    '.css'  = 'text/css; charset=utf-8'
    '.js'   = 'application/javascript; charset=utf-8'
    '.json' = 'application/json; charset=utf-8'
    '.avif' = 'image/avif'
    '.jpg'  = 'image/jpeg'
    '.jpeg' = 'image/jpeg'
    '.png'  = 'image/png'
    '.svg'  = 'image/svg+xml'
}

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

function Write-Log {
    param(
        [string]$Method,
        [string]$Path,
        [int]$StatusCode
    )
    $ts = [DateTime]::Now.ToString('yyyy-MM-dd HH:mm:ss')
    Write-Host "[$ts] $Method $Path -> $StatusCode"
}

function Set-CorsHeaders {
    param([System.Net.HttpListenerResponse]$Response)
    $Response.Headers['Access-Control-Allow-Origin'] = '*'
    $Response.Headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS'
    $Response.Headers['Access-Control-Allow-Headers'] = 'Content-Type, Accept'
}

function Send-BytesResponse {
    param(
        [System.Net.HttpListenerResponse]$Response,
        [int]$StatusCode,
        [string]$ContentType,
        [byte[]]$Bytes,
        [bool]$HeadOnly = $false
    )
    Set-CorsHeaders -Response $Response
    $Response.StatusCode = $StatusCode
    if ($ContentType) {
        $Response.ContentType = $ContentType
    }
    $Response.ContentLength64 = $Bytes.Length
    if (-not $HeadOnly -and $Bytes.Length -gt 0) {
        $Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
    }
    $Response.OutputStream.Close()
}

function Send-JsonResponse {
    param(
        [System.Net.HttpListenerResponse]$Response,
        [int]$StatusCode,
        [object]$Data
    )
    $json = $Data | ConvertTo-Json -Depth 5 -Compress
    $bytes = $utf8NoBom.GetBytes($json)
    $Response.Headers['Cache-Control'] = 'no-store'
    Send-BytesResponse -Response $Response -StatusCode $StatusCode -ContentType 'application/json; charset=utf-8' -Bytes $bytes
}

function Get-StringField {
    param(
        [object]$Obj,
        [string]$Name
    )
    $prop = $Obj.PSObject.Properties[$Name]
    if ($null -eq $prop -or $null -eq $prop.Value) {
        return ''
    }
    return ([string]$prop.Value).Trim()
}

function Save-Inquiry {
    param([hashtable]$Entry)

    if (-not (Test-Path -LiteralPath $dataDir)) {
        New-Item -ItemType Directory -Path $dataDir -Force | Out-Null
    }

    $list = New-Object System.Collections.ArrayList
    if (Test-Path -LiteralPath $inquiriesPath) {
        $raw = [System.IO.File]::ReadAllText($inquiriesPath, $utf8NoBom).Trim()
        if ($raw.Length -gt 0) {
            try {
                $existing = $raw | ConvertFrom-Json
                if ($null -ne $existing) {
                    if ($existing -is [System.Array]) {
                        foreach ($item in $existing) {
                            [void]$list.Add($item)
                        }
                    }
                    else {
                        [void]$list.Add($existing)
                    }
                }
            }
            catch {
                # If file was malformed, preserve an empty list rather than crashing
            }
        }
    }

    [void]$list.Add([PSCustomObject]$Entry)

    if ($list.Count -eq 1) {
        $singleJson = $list[0] | ConvertTo-Json -Depth 5
        $jsonOut = "[`r`n$singleJson`r`n]"
    }
    else {
        $jsonOut = $list.ToArray() | ConvertTo-Json -Depth 5
    }

    [System.IO.File]::WriteAllText($inquiriesPath, $jsonOut, $utf8NoBom)
}

function Handle-Health {
    param(
        [System.Net.HttpListenerRequest]$Request,
        [System.Net.HttpListenerResponse]$Response
    )
    if ($Request.HttpMethod -ne 'GET') {
        Send-JsonResponse -Response $Response -StatusCode 405 -Data ([ordered]@{ ok = $false; error = 'Method not allowed' })
        return 405
    }
    Send-JsonResponse -Response $Response -StatusCode 200 -Data ([ordered]@{ status = 'ok'; service = 'surya-portfolio' })
    return 200
}

function Handle-Contact {
    param(
        [System.Net.HttpListenerRequest]$Request,
        [System.Net.HttpListenerResponse]$Response
    )
    if ($Request.HttpMethod -ne 'POST') {
        Send-JsonResponse -Response $Response -StatusCode 405 -Data ([ordered]@{ ok = $false; error = 'Method not allowed' })
        return 405
    }

    if (-not $Request.HasEntityBody) {
        Send-JsonResponse -Response $Response -StatusCode 400 -Data ([ordered]@{ ok = $false; error = 'Request body is required' })
        return 400
    }

    $encoding = if ($Request.ContentEncoding) { $Request.ContentEncoding } else { $utf8NoBom }
    $reader = New-Object System.IO.StreamReader($Request.InputStream, $encoding)
    try {
        $bodyText = $reader.ReadToEnd()
    }
    finally {
        $reader.Close()
    }

    if ([string]::IsNullOrWhiteSpace($bodyText)) {
        Send-JsonResponse -Response $Response -StatusCode 400 -Data ([ordered]@{ ok = $false; error = 'Empty JSON body' })
        return 400
    }

    try {
        $payload = $bodyText | ConvertFrom-Json
    }
    catch {
        Send-JsonResponse -Response $Response -StatusCode 400 -Data ([ordered]@{ ok = $false; error = 'Invalid JSON payload' })
        return 400
    }

    if ($null -eq $payload) {
        Send-JsonResponse -Response $Response -StatusCode 400 -Data ([ordered]@{ ok = $false; error = 'Invalid JSON payload' })
        return 400
    }

    $name = Get-StringField -Obj $payload -Name 'name'
    $company = Get-StringField -Obj $payload -Name 'company'
    $country = Get-StringField -Obj $payload -Name 'country'
    $email = Get-StringField -Obj $payload -Name 'email'
    $message = Get-StringField -Obj $payload -Name 'message'

    if ([string]::IsNullOrWhiteSpace($name)) {
        Send-JsonResponse -Response $Response -StatusCode 400 -Data ([ordered]@{ ok = $false; error = 'Field "name" is required' })
        return 400
    }
    if ([string]::IsNullOrWhiteSpace($email) -or ($email -notmatch '^[^@\s]+@[^@\s]+\.[^@\s]+$')) {
        Send-JsonResponse -Response $Response -StatusCode 400 -Data ([ordered]@{ ok = $false; error = 'A valid "email" is required' })
        return 400
    }
    if ([string]::IsNullOrWhiteSpace($message)) {
        Send-JsonResponse -Response $Response -StatusCode 400 -Data ([ordered]@{ ok = $false; error = 'Field "message" is required' })
        return 400
    }

    $entry = [ordered]@{
        id        = [guid]::NewGuid().ToString()
        name      = $name
        company   = $company
        country   = $country
        email     = $email
        message   = $message
        createdAt = [DateTime]::UtcNow.ToString('o')
    }

    Save-Inquiry -Entry $entry
    Send-JsonResponse -Response $Response -StatusCode 201 -Data ([ordered]@{ ok = $true; message = 'Inquiry saved' })
    return 201
}

function Handle-Static {
    param(
        [System.Net.HttpListenerRequest]$Request,
        [System.Net.HttpListenerResponse]$Response,
        [string]$RequestPath
    )
    if ($Request.HttpMethod -ne 'GET' -and $Request.HttpMethod -ne 'HEAD') {
        Send-JsonResponse -Response $Response -StatusCode 405 -Data ([ordered]@{ ok = $false; error = 'Method not allowed' })
        return 405
    }

    $decodedPath = [System.Uri]::UnescapeDataString($RequestPath)
    if ($decodedPath -eq '/' -or [string]::IsNullOrWhiteSpace($decodedPath)) {
        $relativePath = 'index.html'
    }
    else {
        $relativePath = $decodedPath.TrimStart('/').Replace('/', '\')
    }

    if ($relativePath.Contains('..')) {
        Send-JsonResponse -Response $Response -StatusCode 403 -Data ([ordered]@{ ok = $false; error = 'Forbidden' })
        return 403
    }

    try {
        $candidatePath = [System.IO.Path]::GetFullPath((Join-Path $rootFullPath $relativePath))
    }
    catch {
        Send-JsonResponse -Response $Response -StatusCode 400 -Data ([ordered]@{ ok = $false; error = 'Bad request path' })
        return 400
    }

    if (-not $candidatePath.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
        Send-JsonResponse -Response $Response -StatusCode 403 -Data ([ordered]@{ ok = $false; error = 'Forbidden' })
        return 403
    }

    if (-not (Test-Path -LiteralPath $candidatePath -PathType Leaf)) {
        Send-JsonResponse -Response $Response -StatusCode 404 -Data ([ordered]@{ ok = $false; error = 'Not found' })
        return 404
    }

    $ext = [System.IO.Path]::GetExtension($candidatePath).ToLowerInvariant()
    if (-not $mimeTypes.ContainsKey($ext)) {
        Send-JsonResponse -Response $Response -StatusCode 403 -Data ([ordered]@{ ok = $false; error = 'File type not allowed' })
        return 403
    }

    $bytes = [System.IO.File]::ReadAllBytes($candidatePath)
    $headOnly = ($Request.HttpMethod -eq 'HEAD')
    Send-BytesResponse -Response $Response -StatusCode 200 -ContentType $mimeTypes[$ext] -Bytes $bytes -HeadOnly $headOnly
    return 200
}

$prefix = "http://localhost:$Port/"
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)

try {
    $listener.Start()
    Write-Host "Server listening on $prefix"
    Write-Host "Serving static files from $rootFullPath"
    Write-Host "Press Ctrl+C to stop."

    while ($listener.IsListening) {
        try {
            $context = $listener.GetContext()
        }
        catch [System.Net.HttpListenerException] {
            break
        }
        catch [System.ObjectDisposedException] {
            break
        }

        $request = $context.Request
        $response = $context.Response
        $path = $request.Url.AbsolutePath
        $method = $request.HttpMethod
        $status = 500

        try {
            if ($method -eq 'OPTIONS') {
                Set-CorsHeaders -Response $response
                $response.StatusCode = 204
                $response.ContentLength64 = 0
                $response.OutputStream.Close()
                $status = 204
            }
            elseif ($path -eq '/api/health') {
                $status = Handle-Health -Request $request -Response $response
            }
            elseif ($path -eq '/api/contact') {
                $status = Handle-Contact -Request $request -Response $response
            }
            elseif ($path.StartsWith('/api/')) {
                Send-JsonResponse -Response $response -StatusCode 404 -Data ([ordered]@{ ok = $false; error = 'Endpoint not found' })
                $status = 404
            }
            else {
                $status = Handle-Static -Request $request -Response $response -RequestPath $path
            }
        }
        catch {
            try {
                Send-JsonResponse -Response $response -StatusCode 500 -Data ([ordered]@{ ok = $false; error = 'Internal server error' })
                $status = 500
            }
            catch {
                # Client likely disconnected
            }
        }
        finally {
            Write-Log -Method $method -Path $path -StatusCode $status
        }
    }
}
finally {
    if ($listener.IsListening) {
        $listener.Stop()
    }
    $listener.Close()
}
