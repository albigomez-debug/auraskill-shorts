SPEC = {"mark": ["¡SU CEREBRO!", "40 años guardado en tarros"], "cta_role": "medico", "cta_set": "sala",
"yt": {"titulo": "Un médico se llevó a casa el cerebro de Einstein... y lo guardó 40 años en tarros 🧠 #shorts", "descripcion": "En 1955 el patólogo Thomas Harvey hizo la autopsia de Einstein y se quedó con su cerebro. Lo cortó en 240 trozos, lo guardó en tarros y en 1997 cruzó Estados Unidos con él en el maletero para visitar a la nieta de Einstein.\n\nFuente: historia de Thomas Harvey y el cerebro de Einstein (1955-1998).\n\nSi te ha gustado, dale like y suscríbete para más datos curiosos.", "hashtags": ["#shorts", "#datoscuriosos", "#einstein", "#ciencia", "#humor"]},
"shots": [
 {"set": "sala", "cam": "M", "items": [
   {"p": "medico", "x": -0.3, "e": "grin", "face": 1, "wave": 1}, {"d": "jar", "a": ["brain"], "x": 0.5, "y": 1.5, "z": 1.3, "w": 0.6, "bob": 1},
   {"d": "jar", "a": ["brain"], "x": 1.1, "y": 1.2, "z": 1.0, "w": 0.45}, {"d": "txt", "a": ["¡40 AÑOS!", "#ff4a3a", 110], "from": "cuarenta", "x": 0, "y": 3.0, "w": 1.6}]},
 {"k": "1955", "set": "sala", "items": [
   {"p": "einstein", "x": -0.6, "e": "neutral", "to": "autopsia-3", "face": 1}, {"d": "doc", "a": ["PRINCETON", "", "1955"], "x": 0.6, "y": 2.0, "z": 0.8, "w": 0.7, "to": "autopsia-3"},
   {"p": "medico", "x": 0.0, "from": "autopsia", "e": "nervous", "e2": "grin", "at": "queda", "face": 0},
   {"d": "brain", "from": "queda", "x": 0.5, "y": 1.4, "z": 1.3, "w": 0.45, "pop": True},
   {"d": "txt", "a": ["¡SIN PERMISO!", "#ff4a3a", 80], "from": "permiso", "x": 0, "y": 3.0, "w": 1.7}]},
 {"k": "corta", "set": "sala", "cam": "C", "items": [
   {"p": "medico", "x": -0.5, "e": "grin", "face": 1},
   {"d": "txt", "a": ["240 TROZOS", "#ffd23f", 100], "from": "doscientos", "to": "tarros-4", "x": 0.1, "y": 2.6, "w": 1.5},
   {"d": "jar", "a": ["brain"], "from": "tarros", "x": 0.2, "y": 1.3, "z": 1.3, "w": 0.35, "pop": True}, {"d": "jar", "a": ["brain"], "from": "tarros+4", "x": 0.6, "y": 1.3, "z": 1.3, "w": 0.35, "pop": True}, {"d": "jar", "a": ["brain"], "from": "tarros+8", "x": 1.0, "y": 1.3, "z": 1.3, "w": 0.35, "pop": True},
   {"d": "label", "a": ["SIDRA", "#a8603a"], "from": "sidra", "x": 0.6, "y": 0.6, "z": 1.4, "w": 1.0},
   {"d": "bottle", "a": ["CERVEZA", "#8a6a2a"], "from": "cerveza", "x": -1.1, "y": 0.8, "z": 1.4, "w": 0.35}]},
 {"k": "echan", "set": "calle", "items": [
   {"p": "medico", "x": -1.4, "mx": 2.4, "e": "grin", "face": 1}, {"d": "brain", "x": -1.1, "mx": 2.4, "y": 1.2, "z": 1.2, "w": 0.35},
   {"d": "sign", "a": [["HOSPITAL"]], "x": -0.6, "y": 3.3, "z": 0.0, "w": 1.6}, {"d": "bub", "a": ["¡FUERA!"], "to": "feliz", "x": -0.6, "y": 2.6, "w": 1.2}]},
 {"k": "1997", "set": "campo", "cam": "W", "items": [
   {"d": "car", "a": ["#3a5a8a"], "x": -0.6, "mx": 1.4, "y": 1.0, "z": 1.0, "w": 3.2, "h": 2.24},
   {"p": "viejo", "x": -0.2, "mx": 1.4, "y": 0.35, "z": 1.05, "e": "grin", "face": 1, "s": 0.75},
   {"d": "txt", "a": ["84 AÑOS", "#ffd23f", 100], "from": "ochenta", "to": "maletero-4", "x": 0, "y": 3.0, "w": 1.4},
   {"d": "jar", "a": ["brain"], "from": "maletero", "x": -1.3, "mx": 1.4, "y": 1.35, "z": 1.2, "w": 0.4, "pop": True},
   {"d": "bub", "a": ["¡EL CEREBRO!"], "from": "maletero", "x": -0.4, "y": 2.8, "w": 1.4}]},
 {"k": "flipa", "set": "calle", "items": [
   {"p": "senora", "x": 0.6, "e": "shock", "face": -1}, {"p": "viejo", "x": -0.6, "e": "grin", "face": 1, "wave": 1},
   {"d": "jar", "a": ["brain"], "x": 0.0, "y": 1.4, "z": 1.3, "w": 0.45}, {"d": "txt", "a": ["¡FLIPA!", "#ff4a3a", 120], "from": "flipa", "x": 0, "y": 3.0, "w": 1.4},
   {"d": "sign", "a": [["PRINCETON"]], "from": "princeton", "x": 0, "y": 3.4, "z": 0.2, "w": 1.6}]},
 {"k": "especial", "set": "sala", "cam": "C", "items": [
   {"p": "medico", "x": -0.5, "e": "neutral", "e2": "nervous", "at": "poco", "face": 1}, {"d": "brain", "x": 0.3, "y": 1.5, "z": 1.3, "w": 0.6, "bob": 1},
   {"d": "q", "x": 0.3, "y": 2.4, "z": 1.2, "w": 0.4, "to": "poco"}, {"d": "txt", "a": ["¡Y POCO MÁS!", "#ff4a3a", 80], "from": "poco@2", "x": 0, "y": 2.8, "w": 1.6}]},
 {"k": "acabó", "set": "sala", "items": [
   {"p": "medico", "x": -0.6, "e": "laugh", "face": 1}, {"d": "jar", "a": ["brain"], "x": 0.2, "y": 1.3, "z": 1.3, "w": 0.4}, {"d": "jar", "a": ["brain"], "x": 0.7, "y": 1.3, "z": 1.3, "w": 0.4},
   {"d": "label", "a": ["PEPINILLOS", "#4a8a3a"], "from": "pepinillos", "x": 0.45, "y": 2.2, "w": 1.2}]},
]}
