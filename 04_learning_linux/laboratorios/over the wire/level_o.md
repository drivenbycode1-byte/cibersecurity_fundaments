comencé verificando si la máquina estba encendida con:
❯ ping -c 1 bandit.labs.overthewire.org
 y me dio:

❯ ping -c 1 bandit.labs.overthewire.org
PING bandit.labs.overthewire.org (13.63.111.222) 56(84) bytes of data.

--- bandit.labs.overthewire.org ping statistics ---
1 packets transmitted, 0 received, 100% packet loss, time 0ms

Envié un paquete pero recibí 0, o sea la máquina no está encendida o:
- El servidor actual no responde a solicitudes ICMP.
- Existe un firewall que filtra esas solicitudes.
- Algún dispositivo de red está bloqueando las respuestas.
- Hay un problema de conectividad específico con ICMP.

de todas maneras me conectaré al servidor para ver que pasa:
> ssh bandit0@bandit.labs.overthewire.org -p 2220

Logré entrar al servidor con la línea de código anterior

En la terminal no podemos ocupar atajos como crtl + l, por que lo que revisamos la terminal:
bandit0@bandit:~$ echo $TERM
xterm-kitty

Sacamos la kitty
bandit0@bandit:~$ export TERM=xterm                                                                             
y no da:
bandit0@bandit:~$ echo $TERM
xterm


Le está indicando a los programas remotos que utilicen las capacidades de una terminal xterm en lugar de las específicas de Kitty.

Entonces hacemo un ls -l y ecnontramos el archivo readme y nas da la contrasena

¡PASAMOS EL NMIVEL 0!