SPEC = {"mark": ["¡EN TREN!", "Tour de Francia, 1904"], "cta_role": "ciclista", "cta_set": "campo",
"yt": {"titulo": "En el Tour de Francia de 1904 los ciclistas iban... en TREN 🚂 #shorts", "descripcion": "El segundo Tour de Francia fue un desastre: corredores en tren y agarrados a coches, clavos en la carretera y aficionados con palos. Meses después descalificaron a los cuatro primeros y el Tour fue para Henri Cornet, de 19 años.\n\nFuente: Tour de Francia 1904.\n\nSi te ha gustado, dale like y suscríbete para más datos curiosos.", "hashtags": ["#shorts", "#datoscuriosos", "#tourdefrance", "#ciclismo", "#humor"]},
"shots": [
 {"set": "campo", "cam": "W", "items": [
   {"d": "train", "x": 0.0, "mx": 1.0, "y": 0.8, "z": -0.6, "w": 3.2}, {"p": "ciclista", "x": -0.4, "mx": 1.0, "y": 1.05, "z": -0.3, "e": "laugh", "face": 1, "wave": 1, "s": 0.8},
   {"d": "bike", "x": -0.4, "mx": 1.0, "y": 1.2, "z": -0.2, "w": 0.6}, {"d": "txt", "a": ["¡EN TREN!", "#ff4a3a", 110], "from": "tren", "x": 0, "y": 3.2, "w": 1.5}]},
 {"k": "segundo", "set": "campo", "items": [
   {"d": "sign", "a": [["TOUR DE FRANCE", "1904"]], "x": 0, "y": 3.2, "z": 0.0, "w": 2.0}, {"p": "ciclista", "x": -0.5, "e": "grin", "e2": "shock", "at": "desastre", "face": 1}, {"d": "bike", "x": 0.3, "y": 0.5, "z": 1.3, "w": 0.9},
   {"d": "txt", "a": ["¡DESASTRE!", "#ff4a3a", 100], "from": "desastre", "x": 0, "y": 2.4, "w": 1.6}]},
 {"k": "Unos", "set": "campo", "cam": "W", "items": [
   {"d": "train", "to": "otros-3", "x": 0.2, "mx": 1.2, "y": 0.8, "z": -0.6, "w": 3.2},
   {"d": "car", "a": ["#3a3a42"], "from": "otros", "to": "aficionados-3", "x": -0.2, "mx": 1.2, "y": 0.75, "z": 0.2, "w": 2.4, "h": 1.68},
   {"p": "ciclista2", "from": "otros", "to": "aficionados-3", "x": -1.4, "mx": 1.2, "e": "laugh", "face": 1, "wave": 1},
   {"p": "fan", "from": "aficionados", "x": -0.6, "e": "laugh", "face": 1}, {"d": "nail", "from": "clavos", "x": 0.4, "y": 0.2, "z": 1.4, "w": 0.6, "pop": True},
   {"p": "ciclista", "from": "pinchar", "x": 1.0, "e": "shock", "face": -1, "fall": "pinchar+4"}, {"d": "txt", "a": ["¡PINCHAZO!", "#ff4a3a", 96], "from": "pinchar", "x": 0, "y": 3.2, "w": 1.6}]},
 {"k": "subida", "set": "campo", "items": [
   {"p": "fan", "x": -0.7, "e": "shout", "face": 1, "wave": 1}, {"d": "stick", "x": -0.35, "y": 1.6, "z": 1.3, "w": 0.15, "from": "palos"}, {"p": "fan", "x": -1.4, "z": 0.6, "e": "shout", "face": 1},
   {"p": "ciclista2", "x": 0.8, "e": "shock", "face": -1, "shake": 1}, {"d": "txt", "a": ["¡PUM! ¡PUM!", "#ff4a3a", 90], "from": "tiros", "x": 0, "y": 3.1, "w": 1.6}, {"d": "smoke", "from": "tiros", "x": 0.2, "y": 2.4, "w": 0.5}]},
 {"k": "Gana", "set": "plaza", "items": [
   {"p": "ciclista", "x": -0.2, "e": "laugh", "e2": "shock", "at": "descalifican", "face": 0, "wave": 1}, {"d": "cup", "to": "descalifican", "x": 0.45, "y": 1.6, "z": 1.3, "w": 0.4},
   {"d": "doc", "a": ["DESCALIFICADOS", "1º 2º 3º 4º"], "from": "descalifican", "x": 0.6, "y": 1.8, "z": 1.2, "w": 0.7, "pop": True},
   {"d": "txt", "a": ["¡FUERA!", "#ff4a3a", 120], "from": "cuatro", "x": 0, "y": 3.1, "w": 1.4}]},
 {"k": "quinto", "set": "plaza", "items": [
   {"p": "nina", "x": -0.2, "e": "laugh", "face": 0, "wave": 1, "s": 1.25}, {"d": "cup", "x": 0.4, "y": 1.6, "z": 1.3, "w": 0.4, "bob": 1},
   {"d": "txt", "a": ["19 AÑOS", "#ffd23f", 110], "from": "diecinueve", "x": 0, "y": 3.0, "w": 1.4}]},
 {"k": "jefe", "set": "sala", "items": [
   {"p": "rico", "x": -0.4, "e": "shout", "face": 1, "wave": 1}, {"d": "doc", "a": ["EL ÚLTIMO TOUR", "FIN"], "x": 0.6, "y": 1.9, "z": 1.0, "w": 0.7},
   {"d": "txt", "a": ["¡Y AQUÍ SIGUE!", "#ff4a3a", 70], "from": "sigue", "x": 0, "y": 3.1, "w": 1.7}]},
 {"k": "eso", "set": "campo", "cam": "W", "items": [
   {"d": "train", "x": -0.4, "mx": 1.0, "y": 0.8, "z": -0.6, "w": 3.2}, {"p": "ciclista", "x": -0.8, "mx": 1.0, "y": 1.05, "z": -0.3, "e": "laugh", "face": 1, "wave": 1, "s": 0.8}]},
]}
