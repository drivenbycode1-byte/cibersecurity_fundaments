sudo apt update && sudo apt full-upgrade -y

Comando	              Función
sudo	              Ejecuta con privilegios administrativos.
apt update	          Actualiza la lista de paquetes disponibles.
&&	                  Ejecuta el siguiente comando solo si el anterior termina correctamente.
apt full-upgrade	  Actualiza los paquetes instalados y resuelve cambios de dependencias.
-y	                  Responde automáticamente «sí» a las confirmaciones habituales.

apt update = para actualizar sistema
apt list --upgradable = ver packetes que pueden actualziarse

apt -s full-upgrade = La opción -s significa simulate (simular). Así podrás revisar qué paquetes se instalarían, actualizarían o eliminarían.

apt upgrade = IMPORTANTE  >> puede joder el sistema
Este comando actualiza paquetes, pero no elimina paquetes existentes para resolver dependencias.
Como Kali es una distribución rolling release, algunas actualizaciones necesitan reemplazar paquetes o modificar dependencias.

systemctl is-system-running 
systemctl: herramienta que permite consultar y administrar los servicios controlados por systemd.
is-system-running: pregunta en qué estado general se encuentra el sistema.
Resultado	  Significado
running	      Sistema funcionando normalmente.
degraded	  Hay alguna unidad que ha fallado.
starting	  El sistema todavía está iniciando.
stopping	  El sistema se está apagando.
maintenance	  El sistema está en modo de mantenimiento.

* Imagina que estás administrando un servidor Linux.
Después de actualizarlo, quieres comprobar si los servicios están funcionando correctamente.
Este comando te permite realizar una primera comprobación.
* Importante: running no garantiza que absolutamente todos los programas funcionen perfectamente. Solo indica que el estado general registrado por systemd es correcto.

sudo dpkg --audit
dpkg = Significa Debian Package. Es una herramienta utilizada para administrar paquetes de software en Debian y distribuciones derivadas, como Kali Linux.
--audit = Significa auditoría. Le indica a dpkg que examine su base de datos y busque paquetes que hayan quedado en estados problemáticos.

Comando	                       ¿Qué comprueba?
systemctl is-system-running	   Estado general de los servicios y unidades gestionados por systemd.
sudo dpkg --audit	           Estado de instalación y configuración de los paquetes Debian.

