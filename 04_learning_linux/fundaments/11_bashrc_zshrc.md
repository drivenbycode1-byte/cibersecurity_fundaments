. = al hace run mkdir .nombre, lo que hace el punto es crear un archivo oculto
rm -r .  = para borrar archivo
$ = recorde que el símbolo sirve para encontrar el valor de x variable. 
Si tengo nombre="Diego" y escribmos:
>echo nombre
>nombre

pero:
>echo $nombre
>Diego

ZSHRC podemos crear utilidades y funciones 
hostname -I = nos da la dirección ip IPv4 privada asignada a Kali Linux. Es la dirección que usaríamos normalmente [ara comuncarnos con] nuestra máquina desde otros dispositivo de la misma red, siempre que la conf de la red y firewall lo poermitan
Por ejemplo, podría tener:

Una IP de Ethernet.
Una IP de Wi-Fi.
na IP de una VPN.
Una IP de una interfaz virtual.
Una dirección IPv6.

hostname -I puede mostrar varias direcciones cuando existen múltiples direcciones configuradas.

Esto es especialmente habitual en laboratorios de ciberseguridad que utilizan máquinas virtuales y VPN.

hostname = nombre de la máquina
hostname -i = la ip que corresponde a ese nombre
hostname -I = no resuelve el nombre del equipo como -i, si no que consulta direcciones ip configuradas en las interfaces de red. Esta vendría siendo red privada asignada a máquina de red

ip a = ahora veremos lo que hace ip a (Internet Protocol Adress) > muestra principalmente interfaces activas. e inactivas.
❯ ip a
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host noprefixroute 
       valid_lft forever preferred_lft forever
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000
    link/ether 00:0c:29:cc:12:bd brd ff:ff:ff:ff:ff:ff
    inet 192.168.100.241/24 brd 192.168.100.255 scope global dynamic noprefixroute eth0
       valid_lft 85130sec preferred_lft 85130sec
    inet6 fe80::20c:29ff:fecc:12bd/64 scope link noprefixroute 
       valid_lft forever preferred_lft forever

ifconfig = tambien tenemos este copmando que es una herramineta tradicional, menos moderna quen ip a, muestra interfaces de red y direcciones ip
❯ ifconfig
eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500
        inet 192.168.100.241  netmask 255.255.255.0  broadcast 192.168.100.255
        inet6 fe80::20c:29ff:fecc:12bd  prefixlen 64  scopeid 0x20<link>
        ether 00:0c:29:cc:12:bd  txqueuelen 1000  (Ethernet)
        RX packets 9756  bytes 597890 (583.8 KiB)
        RX errors 0  dropped 0  overruns 0  frame 0
        TX packets 155  bytes 14711 (14.3 KiB)
        TX errors 0  dropped 0 overruns 0  carrier 0  collisions 0

lo: flags=73<UP,LOOPBACK,RUNNING>  mtu 65536
        inet 127.0.0.1  netmask 255.0.0.0
        inet6 ::1  prefixlen 128  scopeid 0x10<host>
        loop  txqueuelen 1000  (Local Loopback)
        RX packets 4  bytes 240 (240.0 B)
        RX errors 0  dropped 0  overruns 0  frame 0
        TX packets 4  bytes 240 (240.0 B)
        TX errors 0  dropped 0 overruns 0  carrier 0  collisions 0

awk = comando y lenguaje de prog que proocesa lineas de tecto o filtra. Podemos printear argumentos
❯ hostname -I | awk '{print $1}' --> de este output solo quiero que printees el primer argumento, para ver nuestra ip privada
192.168.100.241

cut = también podemos hacerlo con cut, ver la ip privada
de delimitador -d voy a tener un espacio ' ', porque cada ip está separado por espacios, tomo esto como demilitador para quedarme con el filt -f de campo 1
❯ hostname -I | cut -d ' ' -f 1
192.168.100.241

❯ echo "TU ip privada es: "
TU ip privada es: 
❯ echo "TU ip privada es: $(hostname -I | awk '{print $1}')"
TU ip privada es: 192.168.100.241

$() = para imprimir output

~/ = esto es el directorio personal del usuario