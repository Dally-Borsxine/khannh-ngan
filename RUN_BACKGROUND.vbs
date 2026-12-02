' ========================================================
'  💖 CHẠY MÁY CHỦ NGẦM 24/7 (KHÔNG HIỆN CỬA SỔ ĐEN) 💖
'  Phát triển bởi: Antigravity
' ========================================================
Set WshShell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")

' Lay duong dan thu muc hien tai
currentDir = fso.GetParentFolderName(WScript.ScriptFullName)

' Don dep tien trinh cu neu co
WshShell.Run "taskkill /f /im cloudflared.exe", 0, True
WshShell.Run "taskkill /f /im node.exe", 0, True

' Khoi dong server.js chay hoan toan an (windowStyle = 0)
WshShell.CurrentDirectory = currentDir
WshShell.Run "cmd /c node server.js", 0, False

WScript.Sleep 3000

' Thong bao da khoi dong thanh cong
MsgBox "May chu Sinh Nhat & To Tinh da khoi dong NGAM thanh cong!" & vbCrLf & _
       "Duong link online da duoc tao trong file: PUBLIC_URL.txt" & vbCrLf & _
       "He thong se tu dong phat am thanh khi ban gai truy cap!", 64, "May Chu Tu Dong - Antigravity"
