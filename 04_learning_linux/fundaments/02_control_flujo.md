Control del flujo stderr-stdout, operadores y procesos en segundo plano

; = se pueden concatenar dos comandos en un mismo one liner
&& = el segundo operando se ejecuta si y solo si el primer opearndo devuelvo un codigo de estado exitoso
$? = si meustra 0 es porque el comando ejecutado anteriormente en el one liner ha sido exitoso 
|| = es un or 
Hay veces que no nos interesa ver errores, por ejemplo en un bucle el error se define como stderr, que se refencia con el número 2
cuando hacemos > le dicemos a la terminal que redirija algo, esos se llama redirectores
Cuando hacemos algo como 2>/dev/null le decimos que queremos que nos eníe el error al dev/null
el dev/null es como un aguejroi negro, es un recurso que hace que cualqier cosa se borrar o que se desvanezca, entopnces al hacer 2> /dev/null si el comando existe se ejecuta, si no, se ejecuta también pero no me muestra el error. Sireve para cerciorarse de si un camando es erróneo o no.
> = flujo de programa o redirrecionar algún
si hacemos cat /etc/host > /dev/null 2>&1 hacemos que el outmput tambpoco salga ni diga cuando es error. O sea, si yo ejecuto bien un compando pero lo envío /dev/null, no habrá anda en el output, si ese comando lo ejecuto/escribo mal, también irán al /dev/null pero me saldrá el mensaje de error, pero si en caso anterior, no queremos que nos muestre el mensaje de error, le ponemos al final un 2>&1
Ojo que esto cat /etc/host > /dev/null 2>&1 = cat /etc/host &>/dev/null 
.. & = si ejecutamos un procesos y terminamos con &, este proceso se aplciará en segundo plano y podremos seguir usango la terminal
& disown = el proceso ejecutado no dependerá de la terminal o de la consola
En Linux, cada programa/proceso tiene 3 flujos predefinidos o DESCRIPTORES E ARVHICO:
0 = STDIN (Standard Input) → Entrada (lo que tú escribes)
1 = STDOUT (Standard Output) → Salida normal (resultados)
2 = STDERR (Standard Error) → Salida de errores (mensajes de error)

"cat archivo 2>/dev/null" nos desecha todo el stderr(pero no el stdout).
"cat archivo > /dev/null" nos desecha todo el stdout (pero no el stderr).
"cat archivo &>/dev/null" nos desecha tanto el stderr y el stdout.
"wireshark &>/dev/null &" lo abre pero no imprime el output en la terminal y lo deja en segundo plano pero es dependiente de la terminal.
"wireshark &>/dev/null & disown" lo abre sin imprimir el output pero esta vez no es dependiente de la terminal.

stderr: es la parte del output que da error
stdout: es la parte del output que da la información