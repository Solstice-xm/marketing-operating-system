param(
    [int]$Port = 8080
)

$Root = $PSScriptRoot
$Prefix = "http://localhost:$Port/"

$MimeTypes = @{
    '.html' = 'text/html; charset=utf-8'
    '.css'  = 'text/css; charset=utf-8'
    '.js'   = 'application/javascript; charset=utf-8'
    '.json' = 'application/json; charset=utf-8'
    '.md'   = 'text/markdown; charset=utf-8'
    '.svg'  = 'image/svg+xml'
    '.png'  = 'image/png'
    '.jpg'  = 'image/jpeg'
    '.ico'  = 'image/x-icon'
}

$Listener = New-Object System.Net.HttpListener
$Listener.Prefixes.Add($Prefix)

try {
    $Listener.Start()
    Write-Host "Local preview server started: $Prefix"
    Write-Host "Serving directory: $Root"
    Write-Host "Press Ctrl+C to stop."

    while ($Listener.IsListening) {
        $Context = $Listener.GetContext()
        $RequestPath = $Context.Request.Url.AbsolutePath.TrimStart('/')
        if ([string]::IsNullOrWhiteSpace($RequestPath)) {
            $RequestPath = 'index.html'
        }
        $SafePath = $RequestPath.Replace('/', [System.IO.Path]::DirectorySeparatorChar)
        $FullPath = [System.IO.Path]::GetFullPath((Join-Path $Root $SafePath))

        if (-not $FullPath.StartsWith([System.IO.Path]::GetFullPath($Root), [System.StringComparison]::OrdinalIgnoreCase)) {
            $Context.Response.StatusCode = 403
            $Context.Response.Close()
            continue
        }

        if ((Test-Path $FullPath) -and -not (Get-Item $FullPath).PSIsContainer) {
            $Ext = [System.IO.Path]::GetExtension($FullPath).ToLowerInvariant()
            $ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { 'application/octet-stream' }
            $Bytes = [System.IO.File]::ReadAllBytes($FullPath)
            $Context.Response.ContentType = $ContentType
            $Context.Response.ContentLength64 = $Bytes.Length
            $Context.Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
            $Context.Response.StatusCode = 200
        } else {
            $Msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $RequestPath")
            $Context.Response.StatusCode = 404
            $Context.Response.ContentType = 'text/plain; charset=utf-8'
            $Context.Response.ContentLength64 = $Msg.Length
            $Context.Response.OutputStream.Write($Msg, 0, $Msg.Length)
        }
        $Context.Response.Close()
    }
}
catch {
    Write-Error "Failed to run preview server on $Prefix : $_"
}
finally {
    if ($Listener.IsListening) {
        $Listener.Stop()
    }
    $Listener.Close()
}
