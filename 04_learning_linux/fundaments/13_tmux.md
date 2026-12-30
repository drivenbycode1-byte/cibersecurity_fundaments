apt search tmux = para buscar apps
tmux new -s Academia = PAra que no salga el 0 abajo
-s = asigna un nombre a la sesión

ctrl + b -> , = asigna nombre o renombra ventan actual
ctrl + c = ventana nueva
crtl + -> 1-9 = cambio de ventanas
ctrl + b -> m = desbloquea uso de mouse
ctrl + b -> shift + " = split consola
ctrl + b -> o = para alternar entre ventanas split

ctrl + b -> x = kill-pane (cerrar panel). Tenemos ventanas, paneles y sesiones. Hicimos sesión academia, abrimos dos ventanas y la ventana uno tiene dos paneles o terminales en split
ctrl + b -> shift + $ = cerrar sesión
ctrl + b -> shift + % = split vertical
ctrl + b -> d = detached = la ventana con algún proceso continúa es funcionamiento
- tmux list-sessions = lista las sesiones desplagadas con detached 
- tmux attach = inicializa la sesión si e ssolo una
- tmux attach -t Session = te abare la sesión específica

ctrl + b -> w = elige sesión