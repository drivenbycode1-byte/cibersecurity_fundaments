* ~/.ssh, prueba a hacer un rm -r ~/.ssh/* 2>/dev/null
* sudo apt install sshpass
* jecuta el comando 'host bandit.labs.overthewire.org' para ver si te devuelve la IP del servidor (51.20.13.48). Si no te lo devuelve, intenta el comando anterior haciendo uso de un servidor DNS alternativo (Google, por ejemplo): host bandit.labs.overthewire.org 8.8.8.8
* bandit1@bandit.labs.overthewire.org: Permission denied (publickey)  = El problema es que estas desde el usuario bandit0, tienes que abrir una ventana nueva y ahi colocar el sshpass, etc.
* Al hacer ping o directamente intentar conectarme me decia que fallaba y no lo reconocia, tenia el archivo /etc/resolv.conf vacio, añadi estas dos lineas:
-nameserver 8.8.8.8
-nameserver 8.8.4.4
-Guarde los cambios, apague la maquina, la volvi a iiciar y listo
* systemctl status ssh = estado del servicio, sino esta activo se puede activar con systemctl start ssh, luego el mismo comando con enable para qe siempre este activo. para verificar se puede usar ss -tln | grep :22  si salen listen esta activo sino sale nada no y ya con eso se puede conectar al bandit.labs

* La solucion que propone es editar el /etc/resolv.conf y agregar el dns de google que es
-#DNS
-nameserver 8.8.8.8
-nameserver 8.8.4.4
- guardan y luego hacen un kill -9 -1 y vuelven a logear


=== SSH Over the Wire ===

Debemos conectar por SSH  un servidor que es bandit.labs.overthewire.org en un puerto 2220
COn el usuario bandit0 y pass bandit0

SSH = Secure Shell = nombre de un protocolo y del programa que lo implemente cuya principal función es el acceso remoto a un servidor por meio de un canal seguro en el que toda la información está cifrada
Un protocolo es un conjunto de reglas que permiten que dos sitemas se comuniquen me diante un idioma o reglas:
Protocolo	Función
HTTP	    Comunicación web
HTTPS	    Comunicación web cifrada
SSH	        Acceso remoto seguro
DNS	        Resolución de nombres de dominio
TCP	        Transporte fiable de datos

Permite conectarme a otro computador a través de red de forma cifrada.
Ejemplo = Kali a Windows y ejecutar comandos en él
La conexión es remota
Cuando hago ejecuto un comando com whoami, este ese ejecuta en mi terminal Kitty, pero si me conecto por SSH el comando se ejucta en el equipo remoto en donde inicié sesión
SSH permite trabajr con una shell de otro compiutador.

Concepto	    Función
Cliente SSH	    Equipo que inicia la conexión
Servidor SSH	Equipo que recibe la conexión
Dirección IP	Identifica el equipo de destino en la red
Puerto	        Identifica el servicio al que quieres conectarte
Autenticación	Comprueba que tienes autorización para acceder
Cifrado	        Protege la comunicación

Por defecto SSH utilaza pueto TCP 22
Ip es la identificación del equippo y puerto identifica el servicio dentro del equipo, por ejeplo:
> 192.168.100.50:22:
192.168.100.50 es la dirección IP.
22 es el puerto del servicio SSH.

Relación del HAcking con SSH:
- Drante la enumeración de una máquina podrías descubrir que tiene abierto el puerto 22.
Encontrar el puerto 22 abierto no significa que puedas acceder automáticament.
- Necesitas un método de autenticación válido y autorización para conectarte.

¿Cómo puede un profesional de ciberseguridad proteger SSH?
Aquí entramos en un concepto llamado hardening, que significa endurecimiento de la seguridad. Consiste en reducir las posibilidades de que un sistema sea comprometido.
Algunas medidas importantes son:
1. Utilizar autenticación mediante claves SSH
Preferir claves protegidas frente a contraseñas débiles.
2. Deshabilitar el acceso remoto directo de root
Evitar que se inicie sesión directamente con la cuenta administrativa.
3. Mantener OpenSSH actualizado
Instalar correcciones de seguridad.
4. Restringir el acceso mediante firewall
Permitir conexiones SSH solamente desde las redes o direcciones IP autorizadas.
5. Revisar los registros
Detectar intentos de autenticación fallidos o comportamientos sospechosos.
6. Desactivar SSH si no se necesita
Un servicio que no está ejecutándose no ofrece ese punto de entrada.

SSH es un protocolo. El puerto 22 es el puerto TCP que utiliza normalmente.
- sudo ss -tlnp
Opción	Función
ss      Consultar información de sockets
-t	    Mostrar sockets TCP
-l	    Mostrar sockets en escucha
-n	    Mostrar direcciones y puertos numéricos
-p	    Mostrar procesos asociados

Pratimos, vamos a ver si una máquina está encendida con:
ping = El comando ping permite comprobar si un dispositivo responde a determinados mensajes enviados a través de una red. Utiliza un protocolo llamado ICMP (Internet Control Message Protocol).
ping -c 1 bandit.labs.overthewire.org = Cuando ejecutamos este comando Kali intenta enviar un mensaje ICMP al servidor de OverTheWire.
Ese mensaje se llama Echo Request.
Si el servidor responde, envía un Echo Reply.
-c = count, Indica que quieres enviar un o unos paquetess ICMP Echo Request.

❯ ping -c 1 bandit.labs.overthewire.org
PING bandit.labs.overthewire.org (13.63.111.222) 56(84) bytes of data.

Elemento	                    Significado
PING	                        Comando ejecutado
bandit.labs.overthewire.org	    Nombre del servidor
13.63.111.222	                Dirección IPv4 obtenida mediante DNS
56 bytes	                    Tamaño de los datos ICMP
84 bytes	                    Tamaño total habitual del paquete IPv4, incluyendo encabezados

Un paquete es una unidad de información que se transmite a través de una red.
Un paquete IP contiene:
1. Cabecera (header)
Contiene información necesaria para transportar el paquete.Por ejemplo:
Dirección IP de origen.
Dirección IP de destino.
Información del protocolo.
Otros campos de control.

2. Datos (payload)
Es la información que transporta el paquete.
Por ejemplo, un mensaje ICMP.

En este momento la máquina no esta activa nr un principio pero no significa que esté totalmente inactiva, vamos a comprobarlo con ssh el comando que mediante un suario nos conectaremos @ a un x servidor mediante el puerto 2220=

> ssh bandit0@bandit.labs.overthewire.org -p 2220
-p (número)= puerto
-p (conraseña) = password
echo $TERM = aplica echo para ver el valor de term y saber qué terminal se está usansdo

para abrir archivos con comandos especiales, si hacemos cat - solo se queda en escucha (no carga nada), entonces usamos rutas absolutas o desde directorio actual con ./

recordar que si el archivo se llama - linux espera una letra o comando para interpretarlo