-- ============================================
-- LINUX
-- Autor: Diego Silva
-- Fecha: 2026-12-11
-- ============================================

Este repositorio contiene apuntes de fundamentos, mis prácticas y material de estudio de Linux como parte de mi ruta hacia ciberseguridad y análisis de datos.

## Contenido

Sistema Operativo

Un programa o conjunto de programas de un sistema informatico que administra recursos fisicos (hardware), protocoles de ejecucion (software), interfaz de usuario.

Parrot OS o Kali
- Quería comenzar usando Parrot Os para aprender a usar Linux por ser más flexible y amigable según comentarios pero decidí comenzar con Kali. Veremos comómo me va.
- Entender que Kali es el Kernel, Debian es el sistema operativo y Kali Linux usa Debian para crearse.
- Estoy instalando Kali Linux en una máquina virtual. Instalé VMWQare haciéndome un usuario en Broadcom.
- Abrí una nueva máquina virtual en VMWare y seleccioné: Other Linux 6.x kernel 64-bit. Esto significa que linux es el kernel, como lo es NT Windows para windows. NT significa New Technology. Entonces Linux es el Kernel:
- Kernel es el núcleon que administra memoria ram, tiempo de CPU, discos, dispositivos conectados y comuncacíon entre hardware y software.
- CPU (Central Processing Unit) es el procesador y GPU (Graphics Processing Unit) es la tarjeta gráfica.
- RAM (Random Access Memory): Guarda lo que estoy usando ahora.
- Processor	Intel(R) Core(TM) i9-14900K, 3200 Mhz, 24 Core(s), 32 Logical Processor(s)
- 24 núcleos = multitarea, 24 cosas a la vez.
- 32 hilos (thread) = flujo de tareas que pueden enviarse a los núcleos
- EN la configurción le di dos procesadores y dos cores. Esto recordar que es virtual, en la realidad solo tengo un procesador con  24 nucleos pero si pusiera 2 procesadores VMWare lo entiende como dos CPUs diferentes.
*Es importante entender que esta ram y estos núcleos que le estoy dando solo serán ocupados cuando la máquina virtual sea usado. cuando no abra la app no estrán suados.

- Mi router de internet reparte direcciones a todos los dispositivos de mi casa. Con NAt cali se esconde dentro de Windows, pero usamos Bridged para que Windows se puede comunicar con Kali como dos máquinas diferentes, leer el ping al escanear y que la ip aparezca y no termine en x.x.
- DHCP ws un protocolo de internet que asigna automáticamente direcciones IP, el servidor suele ser un router

Kali Linux
- sigo configurando Kali Linux. En este momento entré a la terminal con sudo su y me pidió credenciales para ingresar a root
- apt update = muestra lista nueva de paquetes.
- apt full-upgrade = instala esos paquetes
- después seguimos con apt autoremove
- comienzo instalando este comando:
-> apt install build-essential git vim libxcb1-dev libxcb-util0-dev libxcb-ewmh-dev libxcb-randr0-dev libxcb-icccm4-dev libxcb-keysyms1-dev libxcb-xinerama0-dev libxcb-xkb-dev libasound2-dev libxcb-xtest0-dev libxcb-shape0-dev
- después instalo dos repositorios que son clones:
-> git clone https://github.com/baskerville/bspwm.git
-> git clone https://github.com/baskerville/sxhkd.git
- y después hago make con cd bspwm/ y después un sudo make install, lo mismo con cd sxhkd.
- bspwm = gestor de ventanas que utiliza la partición binaria organiando ventanas.\
- sxhkd = configuuración de teclas de acceso rápido
- cat + nombre de archivo nos sirve para ver la información que tiene el archivo seleccionado.
- grep nos ayuda a encontrar texto que coincida y -E nos sirve para usar dos o más texto que queramos buscar como  | -E "bspwm,sxhkd"

Mi Entorno:
- Win + Enter = Ejecutar la kitty
- Win + shift + q/r = quit/restart bspwm
- Win + q = es para cerar un proceso al seleccionar una ventana
- Win + flechas = Seleccionar el foco
- Win + ctrl + alt + flechas = mostrar el foco, como una preview
- super + ctrl + alt + space = cancelar la preselección
- super + shift + {Left,Down,Up,Right} = mueve la ventana flotante
- super + alt + {Left,Down,Up,Right} = redimensiona la ventana flotante
- Nano, para crear archivo, mkdir crear directorio
- compaudit = nos muestra los posibles archivos inseguros
*Instalé kitty pero no recuerdo porqué, RECORDAR estudiarlo
- ahora voy a instalar Polybar, Picom y Rofi
- Polybar = barra de tareas personalizables
- Picom = transparencias, sombreados, difuminados
- Rofi = conmutador de aplicacionees y vrntanas, lanza apps rapidamente --> para cuando uso win + d lanza una ventana
- cualquier cambio realizado en sxhkd, hay que poner Win + Esc
- Continué con más congifuraciones pero dejaré un notepad para anotar los atajos
- Pues entonces instalé:
    - Kitty para la terminal.
    - Rofi para abrir aplicaciones.
    - Picom para renderizar las ventanas y darle efecto y sincroniación visual.
    - Bspwm par organizar posición y tamaño de las ventanas.
    - sxhkd es el demonio para definir los atajos de teclado y ratón

Fuentes, Kitty, Feh
- Hacknerd Font funcionan todos sus íconos con powerlevel10k que lo isntalaremos en zsch
*Para cambiar tamaño de pantalla en termninal: xrandr --output Virtual-1 --mode 2560x1600

- instalamos también un color.ini y un kitty.conf.
- ahora vamos con feh que e sun  visor

Polybar
- ANtges instalamos imamagick para ver imagen sin visualizadr si no que directo de la consola con kitty +kitten icat [nombre del archivo]

Blur & Picom

Zsh
- ya viene por defecto en Kali pero instaleremos plugins
- instal.e plugins ocmo autocomlete, autosuggestion, sintax highlights, modern completetion system, 

instalando Batcat y Lsd
- Nos sirve para dejar , colorear, destacar con ls y con cat

Configurando Polybar
- Pusimos barras que nos dirán la ip nuestra, la ip de HTB y el la ip target.

Configuración e integración de NVchad en Neovim

=== Comandos de Linux ===

- se encontrarán en hoja linux_command_basics

=== Control del flujo stderr-stdout, operadores y procesos en segundo plano ===
- en md

=== Descriptores de archivo ===

