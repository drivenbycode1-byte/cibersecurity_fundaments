Rutas del sistema:

/: llamado directorio raíz, de él parte toda la información
/bin: incluye los archivos basicos que usa cualquier usuario (cat, ls...)
/sbin: incluye comandos importantes solo para root (sudo, reboot...)
/boot: incluye los archivos necesarios para arrancar el sistema. Algunos de los archivos indispensables para el arranque del sistema son el kernel y el gestor de arranque Grub.
/etc: incluye la configuracion del sistema (usuarios, red...), a niveld e componentedel OS como los que se instala a posteriori. Debe contener únicamente ficheros de configuracion, y no binarios
/home: incluye los directorios personales de los usuarios estándar
/root: es la carpeta personal del usuario root.
/dev: representa el hardware como archivo (teclados, discos...) = cdrom, sda (disco duro), audio, psaux (puesrto PS/2), lpx (impresora), fd0 (disquetera)
/proc: incluye la información de procesos en el momento, sistema de archivos virtual, proporciona info de procesos y aplicaciones que se están ejecutando en nuestro sistema operativo.
/sys: incluye información del sistema y hardware de manera más estructurada
/media: incluye los dispositivos extraibles montados automaticamente (USB, discos duros externos...)
/opt: incluye programas externos (no vienen con el sistema)
/srv: incluye los datos que un servidor comparte (web, ftp...)
/tmp: incluye archivos temporales
/var: incluye archivos que cambian mucho (logs, cache...). La principal función del directorio /var es la detectar problemas y solucionarlos.
/usr: en él estan la mayoria de programas instalados
/lib: incluye las librerias necesarias para que los programas funcionen
/lib64: incluye las librerias necesarias para que los programas de 64 bits funcionen
/lost+found: en el se encuentran archivos que han sido recuperados tras errores del sistema
/mnt: alberga los puntos de montaje de los distintos dispositivos de almacenamiento como por ejemplo discos duros externos, particiones de unidades externas, etc.

los archivos del boot deberían ser usados antes de que kernel empiece a dar las ordenes de incursion de los diferentes mdulois de los sistemas. Kernel = Núcleo OS