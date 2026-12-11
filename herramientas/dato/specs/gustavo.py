SPEC = {"mark": ["¿EL CAFÉ MATA?", "el experimento del rey"], "cta_role": "gemelo", "cta_set": "sala",
"yt": {"titulo": "Un rey de Suecia quiso demostrar que el café MATA... y le salió fatal ☕ #shorts", "descripcion": "Cuenta la historia que Gustavo III de Suecia obligó a dos gemelos condenados a beber café y té a diario para demostrar que el café era veneno. Los médicos que vigilaban murieron antes, al rey lo asesinaron en 1792... y el gemelo del café sobrevivió al del té.\n\nFuente: relato del experimento del café de Gustavo III (siglo XVIII).\n\nSi te ha gustado, dale like y suscríbete para más datos curiosos.", "hashtags": ["#shorts", "#datoscuriosos", "#cafe", "#historia", "#humor"]},
"shots": [
 {"set": "sala", "items": [
   {"p": "rey", "x": -0.5, "e": "shout", "face": 1, "wave": 1}, {"d": "coffee", "x": 0.5, "y": 1.4, "z": 1.3, "w": 0.4, "bob": 1},
   {"d": "skull", "x": 0.5, "y": 2.2, "z": 1.3, "w": 0.3}, {"d": "txt", "a": ["¡FATAL!", "#ff4a3a", 120], "from": "fatal", "x": 0, "y": 3.1, "w": 1.4}]},
 {"k": "Siglo", "set": "sala", "items": [
   {"p": "rey", "x": -0.4, "e": "stern", "e2": "grin", "at": "experimento", "face": 1}, {"d": "flag", "a": ["se"], "x": 0.8, "y": 2.8, "z": 0.2, "w": 0.7},
   {"d": "coffee", "x": 0.5, "y": 1.3, "z": 1.3, "w": 0.35}, {"d": "ex", "from": "odia", "to": "experimento", "x": 0.5, "y": 1.9, "w": 0.3, "pop": True},
   {"d": "txt", "a": ["¡EXPERIMENTO!", "#ffd23f", 80], "from": "experimento", "x": 0, "y": 3.1, "w": 1.7}]},
 {"k": "Coge", "set": "sala", "cam": "W", "items": [
   {"p": "gemelo", "x": -0.7, "e": "nervous", "e2": "grin", "at": "café", "face": 1}, {"p": "gemelo", "x": 0.7, "e": "nervous", "e2": "smile", "at": "té", "face": -1},
   {"d": "coffee", "from": "café", "x": -0.25, "y": 1.3, "z": 1.3, "w": 0.35, "pop": True}, {"d": "teapot", "a": ["#c8e8c8"], "from": "té", "x": 0.25, "y": 1.3, "z": 1.3, "w": 0.4, "pop": True},
   {"d": "label", "a": ["CAFÉ", "#5a3018"], "from": "café", "x": -0.7, "y": 2.7, "w": 0.8}, {"d": "label", "a": ["TÉ", "#3a8a3a"], "from": "té", "x": 0.7, "y": 2.7, "w": 0.8},
   {"d": "txt", "a": ["¡PARA SIEMPRE!", "#ff4a3a", 70], "from": "siempre", "x": 0, "y": 3.3, "w": 1.7}]},
 {"k": "médicos", "set": "sala", "items": [
   {"p": "medico", "x": -1.0, "e": "stern", "face": 1}, {"p": "medico", "x": 1.0, "e": "stern", "face": -1}, {"p": "gemelo", "x": 0.0, "e": "grin", "face": 0},
   {"d": "coffee", "x": 0.4, "y": 1.3, "z": 1.3, "w": 0.3}, {"d": "q", "from": "muera", "x": 0, "y": 2.5, "w": 0.35, "pop": True}]},
 {"k": "primero", "set": "plaza", "cam": "W", "items": [
   {"p": "medico", "x": -1.0, "e": "dazed", "face": 1, "fall": "médicos"}, {"p": "medico", "x": -0.3, "e": "dazed", "face": 1, "fall": "médicos+8"},
   {"p": "rey", "x": 0.8, "e": "shock", "face": -1, "fall": "rey"}, {"d": "txt", "a": ["¡CAEN TODOS!", "#ff4a3a", 80], "from": "rey", "x": 0, "y": 3.0, "w": 1.6}]},
 {"k": "gemelo", "set": "sala", "cam": "C", "items": [
   {"p": "viejo", "x": -0.5, "e": "dazed", "face": 1, "to": "café-2", "fall": "viejísimo"}, {"p": "viejo", "x": 0.0, "e": "laugh", "face": 0, "wave": 1, "from": "café"},
   {"d": "teapot", "a": ["#c8e8c8"], "to": "café-2", "x": 0.4, "y": 1.0, "z": 1.3, "w": 0.35}, {"d": "coffee", "from": "café", "x": 0.4, "y": 1.3, "z": 1.3, "w": 0.35, "bob": 1},
   {"d": "txt", "a": ["¡TAN PANCHO!", "#ffd23f", 90], "from": "pancho", "x": 0, "y": 3.0, "w": 1.6}]},
 {"k": "eso", "set": "sala", "items": [
   {"p": "rey", "x": -0.5, "e": "pained", "face": 1}, {"d": "coffee", "x": 0.5, "y": 1.4, "z": 1.3, "w": 0.4, "bob": 1}]},
]}
