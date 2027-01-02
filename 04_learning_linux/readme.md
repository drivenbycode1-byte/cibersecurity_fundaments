-- ============================================
-- LINUX
-- Autor: Diego Silva
-- Fecha: 2026-12-11
-- ============================================

Este repositorio contiene fundamentos, mis prácticas y material de estudio de Linux como parte de mi ruta hacia ciberseguridad y análisis de datos.

## Contenido

Sistema Operativo
- Kali lnux.
- VMWare.
- Router.
- IP.
- sudo su
- apt update
- apt full-upgrade
- apt autoremove
- make
- sudo make install
- bspwn
- sxhkd
- cat
- grep
- -E
- nano
- mkdir
- compaudit
- polybar
- picom
- rofi
- ZSH

Comandos de Linux
- whoami
- id
- cat
- which
- echo
- /
- ~, ~/, ~/.
- | 
- grep 
- command -v
- pwd
- ls
- -l
- cd
- echo $PATH
- echo $HOME
- echo $DHELL
- $

Cnotrol de flujo
- ;
- &&
- $?
- ||
- stderr
- >
- /dev/null
- 2>&1
- &>
- .. &
- & disown

Descriptores de archivo
- exec
- exec 3<> file
- file
- <
- >
- >&3
- exec 3>&- 
- exec 8>&5
- exec 8>&5-

Lectura Permisos
- touch
- nano
- echo "hola" > file.txt
- echo "hola" >> file.txt
- rm
- d
- .
- rwx
- -
- cat /etc/shadow

Asignación Permisos
- chmod
- -r
- rm
- rmdir
- chgrp
- useradd
- useradd diego -s /bin/bash -d /home/diego
- passwd
- chown
- su
- usermod -aG

Permisos Octales
- 0 al 7

Chattr & lsattr
- f
- lsattr
- chattr + / - / =
- +i
- -V

SUID & SGID
- xargs
- chmod 4755 / chmod u+s

Capabilities
- getcap
- getcap -r / 2>/dev/null
- setcap cap_setuid+ep /usr/bin/python3.14
- sudo setcap -r /usr/bin/python3.14
- SUID
- UID
- CAP_SETUID

Estructura del Directorio del Sistema
- /
- /bin
- /sbin
- /boot
- /etc
- /home
- /root
- /dev
- /proc
- /sys
- /media
- /opt
- /srv
- /tmp
- /var
- /usr
- /lib
- /lib64
- /lost+found
- /mnt

baschrc & zshrc
- .
- rm -r .
- hostname
- hostname -i
- hostname -I
- ip a
- IFCONFIG
- awk
- ❯ hostname -I | awk '{print $1}'
- ❯ hostname -I | cut -d ' ' -f 1
- $()
- ~/

Upgrade
- sudo apt update && sudo apt full-upgrade -y
- apt update
- apt list --upgradable
- apt -s full-upgrade
- apt upgrade *****
- systemctl is-system-running
- sudo dpkg --audit

Tmux
- apt search tmux
- tmux new -s Academia
- tmux list-sessions
- tmux attach
- tmux attach -t Session

Búsqueda a nivel de Sistema
- find
- find / -name passwd 2>/dev/null
- find / -name passwd 2>/dev/null | xargs ls -l
- find / -perm -4000 2>/dev/null 
- find / -group c1pherv0id 2>/dev/null
- find / -group c1pherv0id -type d 2>/dev/null
- find / -group c1pherv0id -type f 2>/dev/null
- find / -user root -writable 2>/dev/null
- find / -user root -executable 2>/dev/null
- find / -user root -executable -type f 2>/dev/null
- find / -name dex\* 2>/dev/null
- find / -name \*exdum\* 2>/dev/null
- find / -name dex\*.sh 2>/dev/null

Intro Scripts en Bash
- head
- tail
- awk
- FS=""
- cut
- -f
- -d
- tr
- -e
- \n

Disk Space
- free -h
- df -h
- df -h /
- lsblk
- htop
- du -sh carpeta/

SSH
- sudo ss -tlnp
- ping 
- ping -c 1 bandit.labs.overthewire.org
- ssh
- -p
- shhpass
