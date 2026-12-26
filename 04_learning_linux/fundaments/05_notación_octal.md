| Octal | Permisos | Significado |
| ----- | -------- | ------------------------------ |
| 7 | rwx | lectura, escritura y ejecución |
| 6 | rw- | lectura y escritura |
| 5 | r-x | lectura y ejecución |
| 4 | r-- | solo lectura |
| 3 | -wx | escritura y ejecución |
| 2 | -w- | solo escritura |
| 1 | --x | solo ejecución |
| 0 | --- | sin permisos |

repaso:
chmod = cambia permiso y se usan con chmod u+wr diego.py / chmod g+x diego.exe / chmod o-w passwd.md
chgrp = cambia el grupo, no el usuario, que tiene los privilegios, como sudo chgrp pentest herramienta.sh / chgrp diego diego.exe
* Podemos hacer los combios desde la misma ruta o no, como por ejemplo chmod +x /home/kali/Descargas/exploit.sh o sudo chgrp pentest /opt/herramientas/

con chmod hacemos los permisos octales, por ejemplo: chmod 755 Descargas/script.py

con useradd agregamos usuario, idealmente hacerlo con -s para la shell y -d para asignarle directorio

chown = cambia el usuario propietario del archivo chown kali archivo.txt
podemos usar almismo tiempo el cambio de dueno y usauario chown kali:pentest herramienta.sh

sudo usermod -aG perros diego = aquí estamos agregando al usuario diego al grupo perros desde el usuraio que no es root por eso usamos sudo, 
si ya estamos en root soolo hacemos usermod -aG perros diego





