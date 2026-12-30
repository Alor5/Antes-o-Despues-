const FALLBACK_EVENTOS = [
  { id: "ww2", titulo: "Segunda Guerra Mundial", anio: 1939, precision: "exacto", imagen: "Imagenes/ww2.jpg" },
  { id: "ww1", titulo: "Primera Guerra Mundial", anio: 1914, precision: "exacto", imagen: "Imagenes/ww1.jpg" },
  { id: "constantinopla", titulo: "Caída de Constantinopla", anio: 1453, precision: "exacto", imagen: "Imagenes/Constantinopla.jpg" },
  { id: "berlin", titulo: "Muro de Berlín", anio: 1961, precision: "exacto", imagen: "Imagenes/murodeberlin.jpg" },
  { id: "reconquista", titulo: "Reconquista Ibérica", anio: 1492, precision: "aproximado", imagen: "Imagenes/Reconquista.jpg" },
  { id: "egipto", titulo: "Civilización Egipcia", anio: -3100, precision: "aproximado", imagen: "Imagenes/Egipcia.jpg" },
  { id: "aquemenida", titulo: "Imperio Aqueménida", anio: -550, precision: "aproximado", imagen: "Imagenes/aquemenida.jpg" },
  { id: "coliseo", titulo: "Coliseo Romano", anio: 80, precision: "aproximado", imagen: "Imagenes/coliseo.jpg" },
  { id: "eeuu", titulo: "Independencia de Estados Unidos", anio: 1776, precision: "exacto", imagen: "Imagenes/EEUU.jpg" },
  { id: "cadiz", titulo: "Constitución de Cádiz", anio: 1812, precision: "exacto", imagen: "Imagenes/Constitución.jpg" },
  { id: "zheng_he", titulo: "Expediciones de Zheng He", anio: 1405, precision: "exacto", imagen: "Imagenes/ZhengHe.jpg" },
  { id: "real_madrid", titulo: "Fundación del Real Madrid", anio: 1902, precision: "exacto", imagen: "Imagenes/RMA.Jpg" },
  { id: "tv", titulo: "Televisor", anio: 1926, precision: "aproximado", imagen: "Imagenes/TV.jpg" },
  { id: "telescopio", titulo: "Telescopio", anio: 1608, precision: "exacto", imagen: "Imagenes/telescopio.jpg" },
  { id: "wurm", titulo: "Glaciación de Würm", anio: -110000, precision: "aproximado", imagen: "Imagenes/glaciación.jpg" },
  { id: "mamut", titulo: "Extinción del mamut lanudo", anio: -4000, precision: "aproximado", imagen: "Imagenes/Mamut.jpg" },
  { id: "kushan", titulo: "Imperio Kushan", anio: -30, precision: "aproximado", imagen: "Imagenes/kushan.jpg" },
  { id: "yuan", titulo: "Dinastía Yuan", anio: 1271, precision: "exacto", imagen: "Imagenes/DinastiaYuan.jpg" },
  { id: "shang", titulo: "Dinastía Shang", anio: -1600, precision: "aproximado", imagen: "Imagenes/DianstiaShang.jpg" },
  { id: "cruzada", titulo: "Primera Cruzada", anio: 1097, precision: "aproximado", imagen: "Imagenes/PrimeraCruzada.jpg" },
  { id: "salamanca", titulo: "Universidad de Salamanca", anio: 1218, precision: "aproximado", imagen: "Imagenes/UniversidadSalamanca.jpg" },
  { id: "madrid", titulo: "Madrid capital", anio: 1561, precision: "exacto", imagen: "Imagenes/MadridCapital.jpg" },
  { id: "napoleon", titulo: "Muerte de Napoleón", anio: 1821, precision: "exacto", imagen: "Imagenes/NapoleonMuerte.jpg" },
  { id: "kalmar", titulo: "Unión de Kalmar", anio: 1397, precision: "exacto", imagen: "Imagenes/UnionKalmar.jpg" },
  { id: "torre_eiffel", titulo: "Torre Eiffel", anio: 1889, precision: "exacto", imagen: "Imagenes/torreEiffel.jpg" },
  { id: "tenochtitlan", titulo: "Conquista de Tenochtitlan", anio: 1521, precision: "exacto", imagen: "Imagenes/Tenochitlan.jpg" },
  { id: "locomotora", titulo: "Locomotora a vapor", anio: 1804, precision: "exacto", imagen: "Imagenes/Locomotora.jpg" },
  { id: "zhou", titulo: "Dinastía Zhou", anio: -1046, precision: "aproximado", imagen: "Imagenes/Zhou.jpg" },
  { id: "sufragio_universal", titulo: "Sufragio Universal", anio: 1893, precision: "exacto", imagen: "Imagenes/SufragioUniversal.jpg" },
  { id: "rueda", titulo: "La Rueda", anio: -4000, precision: "aproximado", imagen: "Imagenes/Rueda.jpg" },
  { id: "edicto_turda", titulo: "Edicto de Turda", anio: 1568, precision: "exacto", imagen: "Imagenes/EdictoTurda.jpg" },
  { id: "plastico", titulo: "El Plástico", anio: 1862, precision: "exacto", imagen: "Imagenes/Plastico.jpg" },
  { id: "maratha", titulo: "Imperio Maratha", anio: 1674, precision: "exacto", imagen: "Imagenes/ImperioMaratha.jpg" },
  { id: "asirio", titulo: "Caída Imperio Asirio", anio: -609, precision: "exacto", imagen: "Imagenes/CaidaAsirio.jpg" },
  { id: "onin", titulo: "Guerra de Onin", anio: 1467, precision: "exacto", imagen: "Imagenes/GuerraOnin.jpg" },
  { id: "verdun", titulo: "Batalla de Verdún", anio: 1916, precision: "exacto", imagen: "Imagenes/Verdun.jpg" },
  { id: "vietnam", titulo: "Guerra de Vietnam", anio: 1955, precision: "exacto", imagen: "Imagenes/GuerraVietnam.jpg" },
  { id: "navarra", titulo: "Reino de Navarra", anio: 824, precision: "aproximado", imagen: "Imagenes/ReinoNavarra.jpg" },
  { id: "nibelungos", titulo: "Cantar de los nibelungos", anio: 1235, precision: "aproximado", imagen: "Imagenes/CantarNibelungos.jpg" },
  { id: "transistor", titulo: "Transistor", anio: 1947, precision: "exacto", imagen: "Imagenes/transistor.jpg" },
  { id: "triple_alianza", titulo: "Guerra de la Triple Alianza", anio: 1864, precision: "exacto", imagen: "Imagenes/GuerraTripleAlianza.jpg" },
  { id: "asedio_paris", titulo: "Asedio Vikingo de Paris", anio: 845, precision: "exacto", imagen: "Imagenes/AsedioParis.jpg" },
  { id: "minoica", titulo: "Civilización Minoica", anio: -2600, precision: "aproximado", imagen: "Imagenes/Minoica.jpg" },
  { id: "union_europea", titulo: "Unión Europea", anio: 1993, precision: "exacto", imagen: "Imagenes/UnionEuropea.jpg" },
  { id: "correo_electronico", titulo: "Correo Electrónico", anio: 1971, precision: "exacto", imagen: "Imagenes/CorreoElectronico.jpg" },
  { id: "otomano", titulo: "Imperio Otomano", anio: 1299, precision: "exacto", imagen: "Imagenes/ImperioOtomano.jpg" },
  { id: "nuevo_mundo", titulo: "Llegada al nuevo mundo", anio: 1492, precision: "exacto", imagen: "Imagenes/NuevoMundo.jpg" },
  { id: "boxers", titulo: "Rebelión de los boxers", anio: 1899, precision: "exacto", imagen: "Imagenes/GuerraBoxers.jpg" },
  { id: "bolonia", titulo: "Universidad de Bolonia", anio: 1088, precision: "exacto", imagen: "Imagenes/UniversidadBolonia.jpg" },
  { id: "submarino", titulo: "El Submarino", anio: 1888, precision: "exacto", imagen: "Imagenes/submarino.jpg" },
  { id: "brexit", titulo: "Brexit", anio: 2020, precision: "exacto", imagen: "Imagenes/Brexit.jpg" },
  { id: "crisis_inmobiliaria", titulo: "Crisis Inmobiliaria", anio: 2008, precision: "exacto", imagen: "Imagenes/CrisisInmobiliaria.jpg" },
  { id: "covid_19", titulo: "Covid-19", anio: 2020, precision: "exacto", imagen: "Imagenes/Covid.jpg" },
  { id: "guerra_irak", titulo: "Guerra de Irak", anio: 2003, precision: "exacto", imagen: "Imagenes/GuerraIrak.jpg" },
  { id: "torres_gemelas", titulo: "Atentado torres gemelas", anio: 2001, precision: "exacto", imagen: "Imagenes/TorresGemelas.jpg" },
  { id: "kennedy", titulo: "Asesinato de John.F Kennedy", anio: 1963, precision: "exacto", imagen: "Imagenes/J.FKennedy.jpg" },
  { id: "bombardeo_atomico", titulo: "Bombardeo Atómico", anio: 1945, precision: "exacto", imagen: "Imagenes/BombaAtomica.jpg" },
  { id: "austro_prusiana", titulo: "Guerra Austro-Prusiana", anio: 1866, precision: "exacto", imagen: "Imagenes/GuerraAustroPrusiana.jpg" },
  { id: "primera_internacional", titulo: "Primera Internacional", anio: 1862, precision: "exacto", imagen: "Imagenes/PrimeraInternacional.jpg" },
  { id: "ochenta_anios", titulo: "Guerra de los Ochenta Años", anio: 1568, precision: "exacto", imagen: "Imagenes/GuerraOchentaAños.jpg" },
  { id: "luis_xiv", titulo: "Luis XIV", anio: 1643, precision: "exacto", imagen: "Imagenes/LuisXIV.jpg" },
  { id: "transicion_espanola", titulo: "Transición española", anio: 1975, precision: "exacto", imagen: "Imagenes/TransicionEspañola.jpg" },
  { id: "euro_espana", titulo: "Euro en España", anio: 2002, precision: "exacto", imagen: "Imagenes/EuroenEspaña.jpg" },
  { id: "smartphone", titulo: "Teléfono Smartphone", anio: 1992, precision: "exacto", imagen: "Imagenes/TelefonoSmartphone.jpg" },
  { id: "bicicleta", titulo: "La Bicicleta", anio: 1817, precision: "exacto", imagen: "Imagenes/Bicicleta.jpg" },
  { id: "independencia_colombia", titulo: "Independencia de Colombia", anio: 1810, precision: "exacto", imagen: "Imagenes/IndependenciaColombia.jpg" },
  { id: "disolucion_urss", titulo: "Disolución de la Unión Soviética", anio: 1991, precision: "exacto", imagen: "Imagenes/DisolucionURSS.jpg" },
  { id: "roswell", titulo: "Incidente Roswell", anio: 1947, precision: "exacto", imagen: "Imagenes/Roswell.jpg" },
  { id: "otan", titulo: "OTAN/NATO", anio: 1949, precision: "exacto", imagen: "Imagenes/OTAN.jpg" },
  { id: "inquisicion", titulo: "La Inquisición", anio: 1184, precision: "exacto", imagen: "Imagenes/Inquisicion.jpg" },
  { id: "rebelion_pope", titulo: "Rebelión de Popé", anio: 1680, precision: "exacto", imagen: "Imagenes/RebeliónPope.jpg" },
  { id: "eolipila", titulo: "La Turbina eolípila", anio: -175, precision: "aproximado", imagen: "Imagenes/Turbina.jpg" },
  { id: "imperio_romano", titulo: "Imperio Romano", anio: -27, precision: "exacto", imagen: "Imagenes/ImperioRomano.jpg" },
  { id: "guerra_cuba", titulo: "Guerra de Cuba", anio: 1895, precision: "exacto", imagen: "Imagenes/GuerraCuba.jpg" },
  { id: "primera_sino_japonesa", titulo: "Primera Guerra Sino-Japonesa", anio: 1894, precision: "exacto", imagen: "Imagenes/PrimeraGuerraSinoJaponesa.jpg" },
  { id: "segunda_sino_japonesa", titulo: "Segunda Guerra Sino-Japonesa", anio: 1937, precision: "exacto", imagen: "Imagenes/SegundaSinoJaponesa.jpg" },
  { id: "zepelin", titulo: "El Zepelín", anio: 1900, precision: "exacto", imagen: "Imagenes/Zepelin.jpg" },
  { id: "independencia_argentina", titulo: "Independencia de Argentina", anio: 1816, precision: "exacto", imagen: "Imagenes/independenciaArgentina.jpg" },
  { id: "batalla_pavia", titulo: "Batalla de Pavía", anio: 1525, precision: "exacto", imagen: "Imagenes/BatallaPavia.jpg" },
  { id: "revolucion_francesa", titulo: "Revolución francesa", anio: 1789, precision: "exacto", imagen: "Imagenes/RevolucionFrancesa.jpg" },
  { id: "cerdo", titulo: "Domesticación del cerdo", anio: -13000, precision: "aproximado", imagen: "Imagenes/Cerdo.jpg" },
  { id: "agricultura", titulo: "Agricultura", anio: -12000, precision: "aproximado", imagen: "Imagenes/Agricultura.jpg" },
  { id: "polvora", titulo: "La Pólvora", anio: 850, precision: "aproximado", imagen: "Imagenes/Polvora.jpg" },
  { id: "califato_omeya", titulo: "Califato Omeya", anio: 661, precision: "exacto", imagen: "Imagenes/Omeya.jpg" },
  { id: "califato_fatimi", titulo: "Califato Fatimí", anio: 909, precision: "exacto", imagen: "Imagenes/Fatimi.jpg" },
  { id: "califato_cordoba", titulo: "Califato de Córdoba", anio: 929, precision: "exacto", imagen: "Imagenes/CalifatoCórdoba.jpg" },
  { id: "trovadores", titulo: "Los Trovadores", anio: 1110, precision: "aproximado", imagen: "Imagenes/trovadores.jpg" },
  { id: "union_sovietica", titulo: "Unión Soviética", anio: 1922, precision: "exacto", imagen: "Imagenes/UnionSovietica.jpg" },
  { id: "edicto_fontainebleau", titulo: "Edicto de Fontainebleau", anio: 1685, precision: "exacto", imagen: "Imagenes/EdictoFontainebleau.jpg" },
  { id: "batalla_varna", titulo: "Batalla de Varna", anio: 1444, precision: "exacto", imagen: "Imagenes/Varna.jpg" },
  { id: "neolitico", titulo: "Neolítico", anio: -10000, precision: "aproximado", imagen: "Imagenes/Neolitico.jpg" },
  { id: "escritura", titulo: "Escritura", anio: -3400, precision: "aproximado", imagen: "Imagenes/escritura.jpg" },
  { id: "piramides_egipto", titulo: "Grandes pirámides de Egipto", anio: -2600, precision: "aproximado", imagen: "Imagenes/Piramides.jpg" },
  { id: "imprenta", titulo: "Imprenta", anio: 1450, precision: "aproximado", imagen: "Imagenes/Imprenta.jpg" },
  { id: "heliocentrismo", titulo: "Heliocentrismo Copérnico", anio: 1543, precision: "exacto", imagen: "Imagenes/Heliocentrismo.jpg" },
  { id: "revolucion_industrial", titulo: "Revolución Industrial", anio: 1762, precision: "aproximado", imagen: "Imagenes/Revolucion industrial.jpg" },
  { id: "teoria_evolucion", titulo: "Teoría de la evolución", anio: 1859, precision: "exacto", imagen: "Imagenes/TeoriaEvolucion.jpg" },
  { id: "bombilla", titulo: "La Bombilla", anio: 1879, precision: "exacto", imagen: "Imagenes/Bombilla.jpg" },
  { id: "primer_vuelo", titulo: "Primer vuelo", anio: 1903, precision: "exacto", imagen: "Imagenes/PrimerVuelo.jpg" },
  { id: "teoria_relatividad", titulo: "Teoría de la relatividad", anio: 1905, precision: "exacto", imagen: "Imagenes/TeoriaRelatividad.jpg" },
  { id: "penicilina", titulo: "Penicilina", anio: 1928, precision: "exacto", imagen: "Imagenes1/Penicilina.jpg" },
  { id: "estructura_adn", titulo: "Estructura del ADN", anio: 1953, precision: "exacto", imagen: "Imagenes1/ADN.jpg" },
  { id: "www", titulo: "World Wide Web", anio: 1989, precision: "exacto", imagen: "Imagenes1/WorldWideWeb.jpg" },
  { id: "revolucion_ia", titulo: "Revolución de la inteligencia artificial", anio: 2022, precision: "exacto", imagen: "Imagenes1/RevoluciónIA.jpg" },
  { id: "primera_ia", titulo: "Primera inteligencia artificial", anio: 1956, precision: "exacto", imagen: "Imagenes1/PrimeraIA.jpg" },
  { id: "papel", titulo: "El Papel", anio: 105, precision: "aproximado", imagen: "Imagenes1/Papel.jpg" },
  { id: "expansion_islam", titulo: "Expansión del Islam", anio: 632, precision: "exacto", imagen: "Imagenes1/ExpansiónIslam.jpg" },
  { id: "reforma_protestante", titulo: "Reforma Protestante", anio: 1517, precision: "exacto", imagen: "Imagenes1/ReformaProtestante.jpg" },
  { id: "genoma_humano", titulo: "Secuenciación del genoma humano", anio: 2003, precision: "exacto", imagen: "Imagenes1/GenomaHumano.jpg" },
  { id: "concilio_nicea", titulo: "Concilio de Nicea", anio: 325, precision: "exacto", imagen: "Imagenes1/ConcilioNicea.jpg" },
  { id: "codigo_hammurabi", titulo: "Código de Hammurabi", anio: -1754, precision: "aproximado", imagen: "Imagenes1/CodigoHammurabi.jpg" },
  { id: "democracia", titulo: "Nacimiento de la democracia", anio: -508, precision: "exacto", imagen: "Imagenes1/Democracia.jpg" },
  { id: "alejandro_magno", titulo: "Conquistas de Alejandro Magno", anio: -334, precision: "exacto", imagen: "Imagenes1/AlejandroMagno.jpg" },
  { id: "cristianismo", titulo: "Cristianismo", anio: 33, precision: "aproximado", imagen: "Imagenes1/Cristianismo.jpg" },
  { id: "carlomagno", titulo: "Carlomagno", anio: 800, precision: "exacto", imagen: "Imagenes1/Carlomagno.jpg" },
  { id: "imperio_mongol", titulo: "Imperio Mongol", anio: 1206, precision: "exacto", imagen: "Imagenes1/ImperioMongol.jpg" },
  { id: "peste_negra", titulo: "Peste Negra", anio: 1347, precision: "exacto", imagen: "Imagenes1/PesteNegra.jpg" },
  { id: "armada_invencible", titulo: "Hundimiento de Armada Invencible", anio: 1588, precision: "exacto", imagen: "Imagenes1/ArmadaInvencible.jpg" },
  { id: "principia_newton", titulo: "Principia de Newton", anio: 1687, precision: "exacto", imagen: "Imagenes1/PrincipiaNewton.jpg" },
  { id: "era_napoleonica", titulo: "Era napoleónica", anio: 1799, precision: "exacto", imagen: "Imagenes1/EraNapoleonica.jpg" },
  { id: "canal_suez", titulo: "Canal de Suez", anio: 1869, precision: "exacto", imagen: "Imagenes1/CanalSuez.jpg" },
  { id: "onu", titulo: "ONU", anio: 1945, precision: "exacto", imagen: "Imagenes1/ONU.jpg" },
  { id: "caida_muro_berlin", titulo: "Caída del Muro de Berlín", anio: 1989, precision: "exacto", imagen: "Imagenes1/CaidaMuroberlin.jpg" },
  { id: "gobekli_tepe", titulo: "Göbekli Tepe", anio: -9600, precision: "aproximado", imagen: "Imagenes1/Göbekli Tepe.jpg" },
  { id: "primeras_ciudades", titulo: "Primeras Ciudades", anio: -4000, precision: "aproximado", imagen: "Imagenes1/PrimerasCiudades.jpg" },
  { id: "batalla_qadesh", titulo: "Batalla de Qadesh", anio: -1274, precision: "exacto", imagen: "Imagenes1/Qadesh.jpg" },
  { id: "fenicios", titulo: "Expansión comercial de los fenicios", anio: -1200, precision: "aproximado", imagen: "Imagenes1/ExpansionComercialFenicia.jpg" },
  { id: "batalla_maraton", titulo: "Batalla de Maratón", anio: -490, precision: "exacto", imagen: "Imagenes1/Maraton.jpg" },
  { id: "unificacion_china", titulo: "Unificación de China (Qin Shi Huang)", anio: -221, precision: "exacto", imagen: "Imagenes1/UnificaciónChina.jpg" },
  { id: "fin_egipto_ptolemaico", titulo: "Fin del Egipto ptolemaico", anio: -30, precision: "exacto", imagen: "Imagenes1/FInEgipto.jpg" },
  { id: "erupcion_vesubio", titulo: "Erupción del Vesubio", anio: 79, precision: "exacto", imagen: "Imagenes1/Vesubio.jpg" },
  { id: "edicto_milan", titulo: "Edicto de Milán", anio: 313, precision: "exacto", imagen: "Imagenes1/Edictomilan.jpg" },
  { id: "santa_sofia", titulo: "Santa Sofía", anio: 537, precision: "exacto", imagen: "Imagenes1/SantaSofia.jpg" },
  { id: "batalla_poitiers", titulo: "Batalla de Poitiers", anio: 732, precision: "exacto", imagen: "Imagenes1/batallaPoitiers.jpg" },
  { id: "vikingos_america", titulo: "Llegada de los vikingos a América", anio: 1000, precision: "aproximado", imagen: "Imagenes1/VikingosAmerica.jpg" },
  { id: "carta_magna", titulo: "Carta Magna", anio: 1215, precision: "exacto", imagen: "Imagenes1/CartaMagna.jpg" },
  { id: "vasco_da_gama", titulo: "Vasco da Gama a la India", anio: 1498, precision: "exacto", imagen: "Imagenes1/VascoDaGama.jpg" },
  { id: "valle_indo", titulo: "Civilizaciones del valle del Indo", anio: -2600, precision: "aproximado", imagen: "Imagenes1/ValledelIndo.jpg" },
  { id: "alto_bajo_egipto", titulo: "Unificación del Alto y Bajo Egipto", anio: -3100, precision: "aproximado", imagen: "Imagenes1/AltoyBajoEgipto.jpg" },
  { id: "nabucodonosor", titulo: "Reinado de Nabucodonosor II", anio: -605, precision: "exacto", imagen: "Imagenes1/Nabucodonosor.jpg" },
  { id: "buda", titulo: "Buda", anio: -563, precision: "aproximado", imagen: "Imagenes1/Buda.jpg" },
  { id: "jesus_nazaret", titulo: "Jesús de Nazaret", anio: -4, precision: "aproximado", imagen: "Imagenes1/Jesus.jpg" },
  { id: "confucianismo", titulo: "Confucianismo", anio: -551, precision: "aproximado", imagen: "Imagenes1/confucianismo.jpg" },
  { id: "peloponeso", titulo: "Guerra del Peloponeso", anio: -431, precision: "exacto", imagen: "Imagenes1/Peloponeso.jpg" },
  { id: "ashoka", titulo: "Reinado de Ashoka", anio: -269, precision: "aproximado", imagen: "Imagenes1/Ashoka.jpg" },
  { id: "anibal_alpes", titulo: "Aníbal cruza los Alpes", anio: -218, precision: "exacto", imagen: "Imagenes1/AnibalAlpes.jpg" },
  { id: "rubicon", titulo: "Julio César cruza el Rubicón", anio: -49, precision: "exacto", imagen: "Imagenes1/Rubicon.jpg" },
  { id: "puente_milvio", titulo: "Batalla del Puente Milvio", anio: 312, precision: "exacto", imagen: "Imagenes1/PuenteMilvio.jpg" },
  { id: "hunos", titulo: "Hunos", anio: 370, precision: "aproximado", imagen: "Imagenes1/Hunos.jpg" },
  { id: "revuelta_nika", titulo: "Revuelta de Niká", anio: 532, precision: "exacto", imagen: "Imagenes1/Nika.jpg" },
  { id: "dinastia_tang", titulo: "Dinastía Tang", anio: 618, precision: "exacto", imagen: "Imagenes1/Dinastía Tang.jpg" },
  { id: "hastings", titulo: "Batalla de Hastings", anio: 1066, precision: "exacto", imagen: "Imagenes1/Hastings.jpg" },
  { id: "mansa_musa", titulo: "Peregrinación de Mansa Musa a La Meca", anio: 1324, precision: "exacto", imagen: "Imagenes1/Mansa Musa.jpg" },
  { id: "batalla_kosovo", titulo: "Batalla de Kosovo", anio: 1389, precision: "exacto", imagen: "Imagenes1/Batalla de Kosovo.jpg" },
  { id: "sitio_orleans", titulo: "Sitio de Orleans", anio: 1429, precision: "exacto", imagen: "Imagenes1/Sitio orleans.jpg" },
  { id: "renacimiento", titulo: "Renacimiento", anio: 1450, precision: "aproximado", imagen: "Imagenes1/Renacimiento.jpg" },
  { id: "atahualpa", titulo: "Captura de Atahualpa", anio: 1532, precision: "exacto", imagen: "Imagenes1/Atahualpa.jpg" },
  { id: "concilio_trento", titulo: "Concilio de Trento", anio: 1545, precision: "exacto", imagen: "Imagenes1/Trento.jpg" },
  { id: "batalla_lepanto", titulo: "Batalla de Lepanto", anio: 1571, precision: "exacto", imagen: "Imagenes1/Batalla de Lepanto.jpg" },
  { id: "guerra_civil_inglesa", titulo: "Guerra civil inglesa", anio: 1642, precision: "exacto", imagen: "Imagenes1/Guerra civil inglesa.jpg" },
  { id: "versalles", titulo: "Palacio de Versalles", anio: 1661, precision: "exacto", imagen: "Imagenes1/Palacio de Versalles.jpg" },
  { id: "revolucion_gloriosa", titulo: "Revolución Gloriosa", anio: 1688, precision: "exacto", imagen: "Imagenes1/Revolución Gloriosa.jpg" },
  { id: "tumbas_ur", titulo: "Tumbas reales de Ur", anio: -2600, precision: "aproximado", imagen: "Imagenes1/Tumbas reales de Ur.jpg" },
  { id: "colapso_bronce", titulo: "Colapso de la Edad del Bronce", anio: -1200, precision: "aproximado", imagen: "Imagenes1/CrisisEdadbronce.jpg" },
  { id: "destruccion_lakis", titulo: "Destrucción de Lakís", anio: -701, precision: "exacto", imagen: "Imagenes1/lakis.jpg" },
  { id: "diez_mil", titulo: "Expedición de los Diez Mil", anio: -401, precision: "exacto", imagen: "Imagenes1/DiezMil.jpg" },
  { id: "agatocles", titulo: "Invasión de África por Agatocles de Siracusa", anio: -310, precision: "exacto", imagen: "Imagenes1/Agatrocles.jpg" },
  { id: "ostracismo", titulo: "El Ostracismo", anio: -510, precision: "aproximado", imagen: "Imagenes1/Ostracismo.jpg" },
  { id: "guerra_social_romana", titulo: "Guerra social romana", anio: -91, precision: "exacto", imagen: "Imagenes1/GuerraSocialRomana.jpg" },
  { id: "peste_antonina", titulo: "La peste antonina", anio: 165, precision: "exacto", imagen: "Imagenes1/PesteAntonina.jpg" },
  { id: "anticitera", titulo: "El mecanismo de Anticitera", anio: -150, precision: "aproximado", imagen: "Imagenes1/Anticitera.jpg" },
  { id: "molinos_hidraulicos", titulo: "Molinos hidráulicos", anio: -280, precision: "aproximado", imagen: "Imagenes1/MolinosHidraulicos.jpg" },
  { id: "acantilados_rojos", titulo: "Batalla de los Acantilados Rojos", anio: 208, precision: "exacto", imagen: "Imagenes1/AcantiladosRojos.jpg" },
  { id: "rebelion_palmira", titulo: "Rebelión de Palmira", anio: 267, precision: "exacto", imagen: "Imagenes1/Palmira.jpg" },
  { id: "imperio_fragmentado_tres", titulo: "El Imperio romano se fragmenta en tres", anio: 260, precision: "exacto", imagen: "Imagenes1/FragmentacionenTres.jpg" },
  { id: "captura_valeriano", titulo: "Captura de Valeriano", anio: 260, precision: "exacto", imagen: "Imagenes1/valeriano.jpg" },
  { id: "adrianopolis", titulo: "Batalla de Adrianópolis", anio: 378, precision: "exacto", imagen: "Imagenes1/Adrianopolis.jpg" },
  { id: "gran_canal_chino", titulo: "Gran Canal chino", anio: 650, precision: "aproximado", imagen: "Imagenes1/Gran Canal chino.jpg" },
  { id: "rio_talas", titulo: "Batalla del río Talas", anio: 751, precision: "exacto", imagen: "Imagenes1/Talas.jpg" },
  { id: "an_lushan", titulo: "La rebelión de An Lushan", anio: 755, precision: "exacto", imagen: "Imagenes1/An Lushan.jpg" },
  { id: "lindisfarne", titulo: "Saqueo del monasterio de Lindisfarne", anio: 793, precision: "exacto", imagen: "Imagenes1/Lindisfarne.jpg" },
  { id: "casa_sabiduria", titulo: "Casa de la Sabiduría de Bagdad", anio: 830, precision: "aproximado", imagen: "Imagenes1/Casa de la Sabiduría.jpg" },
  { id: "gran_zimbabue", titulo: "Gran Zimbabue", anio: 1100, precision: "aproximado", imagen: "Imagenes1/Gran Zimbabue.jpg" },
  { id: "angkor_wat", titulo: "Angkor Wat", anio: 1150, precision: "aproximado", imagen: "Imagenes1/Angkor.jpg" },
  { id: "ain_jalut", titulo: "La batalla de Ain Jalut", anio: 1260, precision: "exacto", imagen: "Imagenes1/Ain Jalut.jpg" },
  { id: "ibn_battuta", titulo: "Los viajes de Ibn Battuta", anio: 1325, precision: "exacto", imagen: "Imagenes1/Ibn Battuta.jpg" },
  { id: "tamerlan_india", titulo: "La invasión de la India por Tamerlán", anio: 1398, precision: "exacto", imagen: "Imagenes1/Tamerlán.jpg" },
  { id: "batalla_kleidion", titulo: "Batalla de Kleidion", anio: 1014, precision: "exacto", imagen: "Imagenes1/Batalla de Kleidion.jpg" },
  { id: "canossa", titulo: "La humillación de Canossa", anio: 1077, precision: "exacto", imagen: "Imagenes1/La humillación de Canossa.jpg" },
  { id: "cuernos_hattin", titulo: "La batalla de los Cuernos de Hattin", anio: 1187, precision: "exacto", imagen: "Imagenes1/Cuernos de Hattin.jpg" },
  { id: "batalla_mohi", titulo: "Batalla de Mohi", anio: 1241, precision: "exacto", imagen: "Imagenes1/Mohi.jpg" },
  { id: "caida_bagdad", titulo: "Caída de Bagdad", anio: 1258, precision: "exacto", imagen: "Imagenes1/Caída de Bagdad.jpg" },
  { id: "batalla_ankara", titulo: "Batalla de Ankara", anio: 1402, precision: "exacto", imagen: "Imagenes1/Batalla de Ankara.jpg" },
  { id: "conquista_ceuta", titulo: "Conquista portuguesa de Ceuta", anio: 1415, precision: "exacto", imagen: "Imagenes1/Conquista portuguesa de Ceuta.jpg" },
  { id: "primera_panipat", titulo: "Primera batalla de Panipat", anio: 1526, precision: "exacto", imagen: "Imagenes1/Primera batalla de Panipat.jpg" },
  { id: "saqueo_roma", titulo: "Saqueo de Roma", anio: 1527, precision: "exacto", imagen: "Imagenes1/Saqueo de Roma.jpg" },
  { id: "templo_mayor", titulo: "La matanza del Templo Mayor de Tenochtitlan", anio: 1520, precision: "exacto", imagen: "Imagenes1/Templo Mayor de Tenochtitlan.jpg" },
  { id: "sitio_malta", titulo: "Gran Sitio de Malta", anio: 1565, precision: "exacto", imagen: "Imagenes1/Gran Sitio de Malta.jpg" },
  { id: "san_bartolome", titulo: "Matanza de San Bartolomé", anio: 1572, precision: "exacto", imagen: "Imagenes1/San Bartolomé.jpg" },
  { id: "sekigahara", titulo: "Batalla de Sekigahara", anio: 1600, precision: "exacto", imagen: "Imagenes1/Sekigahara.jpg" },
  { id: "defenestracion_praga", titulo: "La segunda defenestración de Praga", anio: 1618, precision: "exacto", imagen: "Imagenes2/segunda defenestración de Praga.jpg" },
  { id: "kahlenberg", titulo: "Batalla de Kahlenberg", anio: 1683, precision: "exacto", imagen: "Imagenes2/Batalla de Kahlenberg.jpg" },
  { id: "salem", titulo: "Ejecuciones de Salem", anio: 1692, precision: "exacto", imagen: "Imagenes2/ejecuciones de Salem.jpg" },
  { id: "tregua_doce_anios", titulo: "Tregua de los Doce Años", anio: 1609, precision: "exacto", imagen: "Imagenes2/Tregua de los Doce Años.jpg" },
  { id: "shimabara", titulo: "Rebelión de Shimabara", anio: 1637, precision: "exacto", imagen: "Imagenes2/Shimabara.jpg" },
  { id: "incendio_londres", titulo: "Gran Incendio de Londres", anio: 1666, precision: "exacto", imagen: "Imagenes2/Gran Incendio de Londres.jpg" },
  { id: "royal_society", titulo: "Fundación de la Royal Society", anio: 1660, precision: "exacto", imagen: "Imagenes2/Royal Society.jpg" },
  { id: "san_brice", titulo: "La matanza de San Brice", anio: 1002, precision: "exacto", imagen: "Imagenes2/La matanza de San Brice.jpg" },
  { id: "motin_parma", titulo: "El motín de Parma", anio: 1037, precision: "exacto", imagen: "Imagenes2/motín de Parma.jpg" },
  { id: "visperas_sicilianas", titulo: "Vísperas Sicilianas", anio: 1282, precision: "exacto", imagen: "Imagenes2/Vísperas Sicilianas.jpg" },
  { id: "jacquerie", titulo: "La Jacquerie", anio: 1358, precision: "exacto", imagen: "Imagenes2/La Jacquerie.jpg" },
  { id: "martin_cortes", titulo: "La conspiración de Martín Cortés", anio: 1566, precision: "exacto", imagen: "Imagenes2/La conspiración de martin cortes.jpg" },
  { id: "masaniello", titulo: "Masaniello", anio: 1647, precision: "exacto", imagen: "Imagenes2/Masaniello.jpg" },
  { id: "voc", titulo: "Compañía Neerlandesa de las Indias Orientales", anio: 1602, precision: "exacto", imagen: "Imagenes2/Compañía Neerlandesa de las Indias Orientales.jpg" },
  { id: "shogunato_tokugawa", titulo: "Shogunato Tokugawa", anio: 1603, precision: "exacto", imagen: "Imagenes2/Shogunato Tokugawa.jpg" },
  { id: "jamestown", titulo: "Jamestown", anio: 1607, precision: "exacto", imagen: "Imagenes2/Jamestown.jpg" },
  { id: "fundacion_quebec", titulo: "Fundación de Quebec", anio: 1608, precision: "exacto", imagen: "Imagenes2/Quebec.jpg" },
  { id: "paz_westfalia", titulo: "Paz de Westfalia", anio: 1648, precision: "exacto", imagen: "Imagenes2/Westfalia.jpg" },
  { id: "reino_unido", titulo: "El Reino Unido", anio: 1707, precision: "exacto", imagen: "Imagenes2/UK.jpg" },
  { id: "ejecucion_luis_xvi", titulo: "Ejecución de Luis XVI", anio: 1793, precision: "exacto", imagen: "Imagenes2/Ejecucion luis xvi.jpg" },
  { id: "waterloo", titulo: "Batalla de Waterloo", anio: 1815, precision: "exacto", imagen: "Imagenes2/Waterloo.jpg" },
  { id: "guerra_civil_eeuu", titulo: "Guerra Civil estadounidense", anio: 1861, precision: "exacto", imagen: "Imagenes2/GuerraCivilEEUU.jpg" },
  { id: "emancipacion", titulo: "Proclamación de Emancipación", anio: 1863, precision: "exacto", imagen: "Imagenes2/Proclamación de Emancipación.jpg" },
  { id: "imperio_aleman", titulo: "Imperio alemán", anio: 1871, precision: "exacto", imagen: "Imagenes2/Imperio alemán.jpg" },
  { id: "revolucion_bolchevique", titulo: "Revolución bolchevique", anio: 1917, precision: "exacto", imagen: "Imagenes2/Revolución bolchevique.webp" },
  { id: "wall_street", titulo: "Caída Wall Street", anio: 1929, precision: "exacto", imagen: "Imagenes2/Caída Wall Street.webp" },
  { id: "hitler_canciller", titulo: "Adolf Hitler es nombrado canciller", anio: 1933, precision: "exacto", imagen: "Imagenes2/Adolf Hitler es nombrado canciller.webp" },
  { id: "sputnik", titulo: "Lanzamiento del Sputnik", anio: 1957, precision: "exacto", imagen: "Imagenes2/Lanzamiento del Sputnik 1.webp" },
  { id: "yuri_gagarin", titulo: "Yuri Gagarin viaja al espacio", anio: 1961, precision: "exacto", imagen: "Imagenes2/Yuri Gagarin viaja al espacio.webp" },
  { id: "revolucion_claveles", titulo: "Revolución de los Claveles", anio: 1974, precision: "exacto", imagen: "Imagenes2/Revolución de los Claveles.webp" },
  { id: "genocidio_ruanda", titulo: "Genocidio de Ruanda", anio: 1994, precision: "exacto", imagen: "Imagenes2/Genocidio de Ruanda.webp" },
  { id: "palacio_potala", titulo: "Palacio de Potala", anio: 1645, precision: "exacto", imagen: "Imagenes2/palacio-de-potala.jpg" },
  { id: "batalla_poltava", titulo: "Batalla de Poltava", anio: 1709, precision: "exacto", imagen: "Imagenes2/battle-of-poltava.jpg" },
  { id: "destruccion_ugarit", titulo: "La destrucción de Ugarit", anio: -1190, precision: "aproximado", imagen: "Imagenes2/La destrucción de Ugarit.jpg" },
  { id: "golpe_dario", titulo: "Golpe de Estado de Darío I", anio: -522, precision: "exacto", imagen: "Imagenes2/golpe de Estado de Darío I contra Gaumata.jpg" },
  { id: "intento_asesinato_qin", titulo: "Intento de asesinato del rey de Qin", anio: -227, precision: "exacto", imagen: "Imagenes2/intento de asesinato del rey de Qin.jpg" },
  { id: "san_lorenzo_olmeca", titulo: "Destrucción de San Lorenzo (Olmeca)", anio: -900, precision: "aproximado", imagen: "Imagenes3/Destrucción de San Lorenzo (Olmeca).jpg" },
  { id: "conspiracion_haren", titulo: "La conspiración del harén contra Ramsés III", anio: -1155, precision: "exacto", imagen: "Imagenes2/La conspiración del harén contra Ramsés III.jpg" },
  { id: "ascenso_sargon", titulo: "El ascenso de Sargón", anio: -2334, precision: "aproximado", imagen: "Imagenes2/El ascenso de Sargón.jpg" },
  { id: "asesinato_mursili", titulo: "El asesinato de Mursili I", anio: -1595, precision: "aproximado", imagen: "Imagenes2/El asesinato de Mursili I.jpg" },
  { id: "plaga_baile", titulo: "Plaga del baile", anio: 1518, precision: "exacto", imagen: "Imagenes2/Plaga del baile.jpg" },
  { id: "dinastia_joseon", titulo: "Dinastía Joseon", anio: 1392, precision: "exacto", imagen: "Imagenes2/DianstiaJoseon.jpg" },
  { id: "nba", titulo: "NBA", anio: 1946, precision: "exacto", imagen: "Imagenes2/NBA.jpg" },
  { id: "actividades_bancarias", titulo: "Primeras actividades bancarias", anio: -2000, precision: "aproximado", imagen: "Imagenes2/Actividadesbancarias.jpg" },
  { id: "acunacion_monetaria", titulo: "Acuñación monetaria", anio: -640, precision: "aproximado", imagen: "Imagenes2/Acuñacion.jpg" },
  { id: "manga_moderno", titulo: "Manga moderno", anio: 1902, precision: "aproximado", imagen: "Imagenes2/Primer manga moderno.jpg" },
  { id: "primer_mundial", titulo: "Primer Mundial de fútbol", anio: 1930, precision: "exacto", imagen: "Imagenes2/Primer-Mundial-de-Fútbol.jpg" },
  { id: "portugal_austria", titulo: "Portugal bajo la casa de Austria", anio: 1580, precision: "exacto", imagen: "Imagenes2/Portugal bajo la casa de Austria.jpg" },
  { id: "cueva_denisova", titulo: "Primeras ocupaciones de la cueva de Denísova", anio: -300000, precision: "aproximado", imagen: "Imagenes2/Primeras ocupaciones de la cueva de Denísova.jpg" },
  { id: "batalla_kalka", titulo: "Batalla del río Kalka", anio: 1223, precision: "exacto", imagen: "Imagenes2/Batalla del río Kalka.jpg" },
  { id: "ivan_iv_zar", titulo: "Iván IV es coronado zar", anio: 1547, precision: "exacto", imagen: "Imagenes2/Iván IV es coronado zar.jpg" },
  { id: "epoca_tumultos", titulo: "Época de los Tumultos", anio: 1605, precision: "exacto", imagen: "Imagenes2/Época de los Tumultos.jpg" },
  { id: "imperio_ruso", titulo: "Imperio ruso", anio: 1721, precision: "exacto", imagen: "Imagenes2/Imperio ruso.jpg" },
  { id: "batalla_borodino", titulo: "Batalla de Borodinó", anio: 1812, precision: "exacto", imagen: "Imagenes2/Batalla de Borodinó.jpg" },
  { id: "gran_purga", titulo: "Gran Purga", anio: 1936, precision: "exacto", imagen: "Imagenes2/Gran Purga.jpg" },
  { id: "operacion_barbarroja", titulo: "Operación Barbarroja", anio: 1941, precision: "exacto", imagen: "Imagenes2/Operación Barbarroja.jpg" },
  { id: "chernobil", titulo: "Accidente de Chernóbil", anio: 1986, precision: "exacto", imagen: "Imagenes2/Accidente nuclear de Chernóbil.jpg" },
  { id: "vladimir_putin", titulo: "Vladímir Putin gana las elecciones", anio: 2000, precision: "exacto", imagen: "Imagenes2/Vladímir Putin gana las elecciones.jpg" },
  { id: "republica_romana", titulo: "República romana", anio: -509, precision: "exacto", imagen: "Imagenes2/REPÚBLICA-ROMANA.jpg" },
  { id: "periodo_jomon", titulo: "Período Jōmon", anio: -14500, precision: "aproximado", imagen: "Imagenes2/Jōmon.jpg" },
  { id: "ceramica", titulo: "La Cerámica", anio: -7000, precision: "aproximado", imagen: "Imagenes2/cerámica.jpg" },
  { id: "navegacion_maritima", titulo: "Navegación marítima", anio: -5000, precision: "aproximado", imagen: "Imagenes2/Navegación marítima.jpg" },
  { id: "papiro", titulo: "El Papiro", anio: -3000, precision: "aproximado", "imagen": "Imagenes2/el papiro.jpg" },
  { id: "metalurgia_hierro", titulo: "Metalurgia del hierro", anio: -1200, precision: "aproximado", imagen: "Imagenes2/metalurgia del hierro.jpg" },
  { id: "brujula_magnetica", titulo: "Brújula magnética", anio: 900, precision: "aproximado", imagen: "Imagenes2/brújula magnética.jpg" },
  { id: "ibn_al_haytham", titulo: "Estudios de la visión de Ibn al-Haytham", anio: 1000, precision: "aproximado", imagen: "Imagenes2/estudios de la visión de Ibn al-Haytham.jpg" },
  { id: "gafas", titulo: "Las Gafas", anio: 1280, precision: "aproximado", imagen: "Imagenes2/gafas.jpg" },
  { id: "microscopio_compuesto", titulo: "Microscopio compuesto", anio: 1590, precision: "aproximado", imagen: "Imagenes2/microscopio compuesto.jpg" },
  { id: "barometro_mercurio", titulo: "Barómetro de mercurio", anio: 1643, precision: "exacto", imagen: "Imagenes2/barómetro de mercurio.jpg" },
  { id: "primer_rascacielos", titulo: "Primer rascacielos", anio: 1884, precision: "exacto", imagen: "Imagenes2/primer rascacielos.jpg" },
  { id: "velocidad_luz", titulo: "Confirmación de la velocidad finita de la luz", anio: 1676, precision: "exacto", imagen: "Imagenes2/Confirmación de la velocidad finita de la luz.jpg" },
  { id: "globo_aerostatico", titulo: "Globo aerostático", anio: 1783, precision: "exacto", imagen: "Imagenes2/globo aerostático.jpg" },
  { id: "vacuna_viruela", titulo: "Primera vacuna contra la viruela", anio: 1796, precision: "exacto", imagen: "Imagenes2/Primera vacuna contra la viruela.jpg" },
  { id: "bateria_electrica", titulo: "Batería eléctrica", anio: 1800, precision: "exacto", imagen: "Imagenes2/Bateria eléctrica.jpg" },
  { id: "primera_fotografia", titulo: "Primera fotografía permanente", anio: 1826, precision: "exacto", imagen: "Imagenes2/Primera fotografía.jpg" },
  { id: "telegrafo", titulo: "El telégrafo", anio: 1837, precision: "exacto", imagen: "Imagenes2/telégrafo.jpg" },
  { id: "telefono", titulo: "El Teléfono", anio: 1876, precision: "exacto", imagen: "Imagenes2/teléfono.jpg" },
  { id: "automovil_gasolina", titulo: "Automóvil de gasolina", anio: 1885, precision: "exacto", imagen: "Imagenes2/automóvil de gasolina de Benz.jpg" },
  { id: "rayos_x", titulo: "Rayos X", anio: 1895, precision: "exacto", imagen: "Imagenes2/rayos x.jpg" },
  { id: "fision_nuclear", titulo: "Fisión nuclear", anio: 1938, precision: "exacto", imagen: "Imagenes2/fisión nuclear.jpg" },
  { id: "microprocesador", titulo: "Microprocesador comercial", anio: 1971, precision: "exacto", imagen: "Imagenes2/Microprocesador.jpg" },
  { id: "crispr_cas9", titulo: "CRISPR-Cas9", anio: 2012, precision: "exacto", imagen: "Imagenes2/CRISPR-Cas9.jpg" },
  { id: "chatgpt", titulo: "Chat-GPT", anio: 2022, precision: "exacto", imagen: "Imagenes2/GPT.jpg" },
  { id: "pesca_marina", titulo: "Pesca y explotación de recursos marinos", anio: -60000, precision: "aproximado", imagen: "Imagenes2/Pesca y explotación de recursos marinos.jpg" },
  { id: "redes_pesca", titulo: "Redes de pesca", anio: -20000, precision: "aproximado", imagen: "Imagenes2/Redes de pesca.jpg" },
  { id: "fermentacion_bebidas", titulo: "Fermentación de bebidas", anio: -8000, precision: "aproximado", imagen: "Imagenes2/Fermentación de bebidas.jpg" },
  { id: "metalurgia_cobre", titulo: "Metalurgia del cobre", anio: -6500, precision: "aproximado", imagen: "Imagenes2/Metalurgia del cobre.jpg" },
  { id: "vino", titulo: "El Vino", anio: -6000, precision: "aproximado", imagen: "Imagenes2/El Vino.jpg" },
  { id: "arado_agricola", titulo: "Arado agrícola", anio: -4000, precision: "aproximado", imagen: "Imagenes2/Arado agrícola.jpg" },
  { id: "vela_embarcaciones", titulo: "Vela para embarcaciones", anio: -3200, precision: "aproximado", imagen: "Imagenes2/Vela para embarcaciones.jpg" },
  { id: "cirugia_craneal", titulo: "Cirugía craneal", anio: -2600, precision: "aproximado", imagen: "Imagenes2/Cirugía craneal.jpg" },
  { id: "carros_guerra", titulo: "Carros de guerra ligeros", anio: -2000, precision: "aproximado", imagen: "Imagenes2/Carros de guerra ligeros.jpg" },
  { id: "tablas_matematicas", titulo: "Tablas matemáticas", anio: -1800, precision: "aproximado", imagen: "Imagenes2/Tablas matemáticas.jpg" },
  { id: "vidrio", titulo: "El vidrio", anio: -1500, precision: "aproximado", imagen: "Imagenes2/vidrio.jpg" },
  { id: "molinos_viento", titulo: "Molinos de viento", anio: 650, precision: "aproximado", imagen: "Imagenes2/molinos de viento.jpg" },
  { id: "don_quijote", titulo: "Don Quijote", anio: 1605, precision: "exacto", imagen: "Imagenes2/Don Quijote.jpg" },
  { id: "calendario_gregoriano", titulo: "Calendario gregoriano", anio: 1582, precision: "exacto", imagen: "Imagenes2/calendario gregoriano.jpg" },
  { id: "mozart", titulo: "Wolfgang Amadeus Mozart", anio: 1756, precision: "exacto", imagen: "Imagenes2/mozart.jpg" },
  { id: "beethoven", titulo: "Ludwig van Beethoven", anio: 1770, precision: "exacto", imagen: "Imagenes2/beethoven.jpg" },
  { id: "the_beatles", titulo: "The Beatles", anio: 1960, precision: "exacto", imagen: "Imagenes2/The Beatles.jpg" },
  { id: "happy_birthday", titulo: "Happy Birthday to You", anio: 1893, precision: "exacto", imagen: "Imagenes2/Happy Birthday to You.jpg" },
  { id: "despacito", titulo: "\"Despacito\" Luis Fonsi y Daddy Yankee", anio: 2017, precision: "exacto", imagen: "Imagenes3/Despasito.jpg" },
  { id: "descubrimiento_jupiter", titulo: "Descubrimiento de Júpiter", anio: 1610, precision: "exacto", imagen: "Imagenes3/Descubrimiento de jupiter.jpg" },
  { id: "tratado_tordesillas", titulo: "Tratado de Tordesillas", anio: 1494, precision: "exacto" },
  { id: "guerra_emu", titulo: "Guerra del Emú", anio: 1932, precision: "exacto", imagen: "Imagenes3/Emu.jpg" },
  { id: "primeros_juegos_olimpicos", titulo: "Primero Juegos Olímpicos", anio: -776, precision: "exacto", imagen: "Imagenes3/Primero Juegos Olímpicos.jpg" },
  { id: "canal_panama", titulo: "Canal de Panamá", anio: 1914, precision: "exacto", imagen: "Imagenes3/Canal de Panamá.jpg" },
  { id: "tratado_maastricht", titulo: "Tratado de Maastricht", anio: 1992, precision: "exacto", imagen: "Imagenes3/tratado-maastrich.jpg" },
  { id: "tratado_lisboa", titulo: "Tratado de Lisboa", anio: 2009, precision: "exacto", imagen: "Imagenes3/TratadoLisboa.jpg" },
  { id: "rorkes_drift", titulo: "Batalla de Rorke's Drift", anio: 1879, precision: "exacto", imagen: "Imagenes3/13-Rorkes-Drift.jpg" },
  { id: "segunda_guerra_boer", titulo: "Segunda Guerra Bóer", anio: 1899, precision: "exacto", imagen: "Imagenes3/Segunda Guerra Bóer.jpg" },
  { id: "campos_concentracion", titulo: "Campos de concentración", anio: 1900, precision: "aproximado", imagen: "Imagenes3/Campos de concentración.jpg" },
  { id: "el_tanque", titulo: "El Tanque", anio: 1915, precision: "exacto", imagen: "Imagenes3/tanque.jpg" },
  { id: "ferrari", titulo: "Ferrari", anio: 1929, precision: "exacto", imagen: "Imagenes3/ferrari.jpg" },
  { id: "mercedes_benz", titulo: "Mercedes-Benz", anio: 1926, precision: "exacto", imagen: "Imagenes3/mercedes.jpg" },
  { id: "independencia_brasil", titulo: "Independencia de Brasil", anio: 1821, precision: "exacto" },
  { id: "espanoles_japon", titulo: "Llegada de los españoles a Japón", anio: 1549, precision: "exacto", imagen: "Imagenes3/españoles en japon.jpg" },
  { id: "edad_oro_pirateria", titulo: "Edad de oro de la piratería", anio: 1650, precision: "aproximado", imagen: "Imagenes3/pirateria.jpg" },
  { id: "cultura_hallstatt", titulo: "Cultura de Hallstatt", anio: -1200, precision: "aproximado", imagen: "Imagenes3/Hallstatt.jpg" },
  { id: "reino_aragon", titulo: "Reino de Aragón", anio: 1035, precision: "exacto", imagen: "Imagenes3/Aragon.jpg" },
  { id: "reino_leon", titulo: "Reino de León", anio: 910, precision: "exacto", imagen: "Imagenes3/Leon.jpg" },
  { id: "imperio_inca", titulo: "Imperio Inca", anio: 1438, precision: "exacto", imagen: "Imagenes3/incas.jpg" },
  { id: "imperio_azteca", titulo: "Imperio Azteca", anio: 1325, precision: "exacto", imagen: "Imagenes3/Aztecas.jpg" },
  { id: "fundacion_tenochtitlan", titulo: "Tenochtitlán", anio: 1325, precision: "exacto", imagen: "Imagenes3/tenochitlan.jpg" },
  { id: "shogunato_kamakura", titulo: "Shogunato Kamakura", anio: 1185, precision: "exacto", imagen: "Imagenes3/kamakura.jpg" },
  { id: "iphone", titulo: "iPhone", anio: 2007, precision: "exacto", imagen: "Imagenes3/apple.jpg" },
  { id: "samsung", titulo: "Samsung", anio: 1938, precision: "exacto", imagen: "Imagenes3/samsung.jpg" },
  { id: "gominolas", titulo: "Las gominolas", anio: 1905, precision: "aproximado", imagen: "Imagenes3/gominolas.jpg" },
  { id: "coca_cola", titulo: "Coca-Cola", anio: 1886, precision: "exacto", imagen: "Imagenes3/coca-cola.jpg" },
  { id: "guerra_civil_espanola", titulo: "Guerra civil española", anio: 1936, precision: "exacto", imagen: "Imagenes3/guerracivilesp.jpg" },
  { id: "pacto_varsovia", titulo: "Pacto de Varsovia", anio: 1955, precision: "exacto", imagen: "Imagenes3/Pactovarsovia.jpg" },
  { id: "segunda_cruzada", titulo: "Segunda cruzada", anio: 1147, precision: "exacto", imagen: "Imagenes3/Segunda cruzada.jpg" },
  { id: "imperio_espanol", titulo: "Imperio español", anio: 1492, precision: "exacto", imagen: "Imagenes3/spain.jpg" },
  { id: "crisis_misiles", titulo: "Crisis de los misiles", anio: 1962, precision: "exacto", imagen: "Imagenes3/crisismisiles.jpg" },
  { id: "operacion_condor", titulo: "Operación Cóndor", anio: 1975, precision: "exacto", imagen: "Imagenes3/operacion-condor.jpg" },
  { id: "manifiesto_comunista", titulo: "Manifiesto comunista", anio: 1868, precision: "exacto", imagen: "Imagenes3/Manifiesto comunista.jpg" },
  { id: "comuna_francesa", titulo: "Comuna francesa", anio: 1871, precision: "exacto", imagen: "Imagenes3/comuna francesa.jpg" },
  { id: "sijismo", titulo: "El Sijismo", anio: 1469, precision: "aproximado", imagen: "Imagenes3/sijismo.jpg" },
  { id: "perros_poker", titulo: "Perros jugando al póker", anio: 1903, precision: "exacto", imagen: "Imagenes3/Perros-jugando-al-poker.jpg" },
  { id: "cisma_occidente", titulo: "Cisma de Occidente", anio: 1378, precision: "exacto", imagen: "Imagenes3/cisma de occidente.jpg" },
  { id: "fertilizante_quimico", titulo: "Fertilizante químico", anio: 1840, precision: "aproximado", imagen: "Imagenes3/Fertilizante.jpg" },
  { id: "hosoda_eishi", titulo: "Hosoda Eishi", anio: 1756, precision: "exacto", imagen: "Imagenes3/Hosoda Eishi.jpg" },
  { id: "ballesta", titulo: "La Ballesta", anio: -450, precision: "aproximado", imagen: "Imagenes3/Ballesta.jpg" },
  { id: "liga_cambrai", titulo: "Guerra de la liga de Cambrai", anio: 1508, precision: "exacto", imagen: "Imagenes3/liga de cambrai.jpg" },
  { id: "imperio_shonghai", titulo: "Imperio Shonghai", anio: 1464, precision: "exacto", imagen: "Imagenes3/Shonghai.jpg" },
  { id: "codigo_morse", titulo: "Código Morse", anio: 1837, precision: "exacto", imagen: "Imagenes3/Morse.jpg" },
  { id: "coloso_rodas", titulo: "Coloso de Rodas", anio: -280, precision: "aproximado", imagen: "Imagenes3/coloso-de-rhodas.jpg" },
  { id: "movimiento_hippie", titulo: "Movimiento Hippie", anio: 1960, precision: "aproximado", imagen: "Imagenes3/hippie.jpg" }
];

const AUTO_NEXT_MS = 1300;
const MAX_LIVES = 1;
const STORAGE_KEYS = {
  best: "history_time_best",
  streak: "history_time_streak",
  muted: "history_time_muted"
};

function readStorage(key, fallback = null) {
  try {
    const value = localStorage.getItem(key);
    return value !== null ? value : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    // Ignorar errores de almacenamiento (p. ej. modo privado restringido)
  }
}

const SoundFX = (() => {
  let audioCtx = null;
  let muted = readStorage(STORAGE_KEYS.muted, "false") === "true";

  function getContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtx) {
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone({ freq, endFreq = null, duration = 0.14, type = "sine", volume = 0.12, delay = 0 }) {
    if (muted) return;
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 1), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isMuted() {
      return muted;
    },
    toggleMute() {
      muted = !muted;
      writeStorage(STORAGE_KEYS.muted, muted);
      if (!muted) {
        getContext();
      }
      return muted;
    },
    playCorrect() {
      playTone({ freq: 523.25, duration: 0.11, type: "triangle", volume: 0.12, delay: 0 });
      playTone({ freq: 659.25, duration: 0.16, type: "triangle", volume: 0.13, delay: 0.08 });
    },
    playWrong() {
      playTone({ freq: 240, endFreq: 155, duration: 0.22, type: "sawtooth", volume: 0.08, delay: 0 });
    },
    playGameOver() {
      playTone({ freq: 329.63, duration: 0.14, type: "triangle", volume: 0.11, delay: 0 });
      playTone({ freq: 261.63, duration: 0.14, type: "triangle", volume: 0.11, delay: 0.13 });
      playTone({ freq: 196.0, duration: 0.28, type: "triangle", volume: 0.12, delay: 0.26 });
    }
  };
})();

let eventos = [...FALLBACK_EVENTOS];
let streak = Math.max(0, Number(readStorage(STORAGE_KEYS.streak, 0)) || 0);
let best = Math.max(streak, Number(readStorage(STORAGE_KEYS.best, 0)) || 0);
let lives = MAX_LIVES;
let eventA = null;
let eventB = null;
let lastPairKey = "";
let usedEventIds = new Set();
let roundTimer = null;

const elStreak = document.getElementById("streak");
const elBest = document.getElementById("best");
const btnSound = document.getElementById("btn-sound");
const elMediaA = document.getElementById("media-a");
const elImgA = document.getElementById("img-a");
const elTitleA = document.getElementById("title-a");
const elYearA = document.getElementById("year-a");
const elMediaB = document.getElementById("media-b");
const elImgB = document.getElementById("img-b");
const elTitleB = document.getElementById("title-b");
const elYearB = document.getElementById("year-b");
const elCardB = document.getElementById("card-b");
const elFeedback = document.getElementById("feedback");
const btnAntes = document.getElementById("btn-antes");
const btnDespues = document.getElementById("btn-despues");
const gameArea = document.getElementById("game-area");
const gameOver = document.getElementById("gameover");
const finalScore = document.getElementById("final-score");
const btnRestart = document.getElementById("btn-restart");

function formatYear(anio) {
  if (anio < 0) return `${Math.abs(anio).toLocaleString("es-ES")} a. C.`;
  return `${anio}`;
}

function updateSoundButton() {
  const muted = SoundFX.isMuted();
  btnSound.textContent = muted ? "🔇" : "🔊";
  btnSound.setAttribute("aria-pressed", String(muted));
  btnSound.setAttribute("aria-label", muted ? "Activar sonido" : "Silenciar sonido");
  btnSound.title = muted ? "Activar sonido" : "Silenciar sonido";
}

function updateHUD() {
  elStreak.textContent = streak;
  elBest.textContent = best;
}

function renderEventMedia(mediaEl, imgEl, event) {
  const src = typeof event.imagen === "string" ? event.imagen.trim() : "";

  mediaEl.dataset.currentSrc = src;

  if (!src) {
    mediaEl.hidden = true;
    imgEl.removeAttribute("src");
    imgEl.alt = "";
    return;
  }

  mediaEl.hidden = true;

  const loader = new Image();
  loader.onload = () => {
    if (mediaEl.dataset.currentSrc !== src) return;
    imgEl.src = src;
    imgEl.alt = event.titulo;
    mediaEl.hidden = false;
  };
  loader.onerror = () => {
    if (mediaEl.dataset.currentSrc !== src) return;
    mediaEl.hidden = true;
    imgEl.removeAttribute("src");
    imgEl.alt = "";
  };
  loader.src = src;
}

function resetCycle(keepEvent = null) {
  usedEventIds.clear();
  if (keepEvent) {
    usedEventIds.add(keepEvent.id);
  }
}

function getEligibleEvents(excludeEvent = null, avoidLastPair = true) {
  return eventos.filter(e => {
    if (usedEventIds.has(e.id)) return false;
    if (excludeEvent) {
      if (e.id === excludeEvent.id) return false;
      if (avoidLastPair) {
        const pairKey = [excludeEvent.id, e.id].sort().join("-");
        if (pairKey === lastPairKey) return false;
      }
    }
    return true;
  });
}

function pickRandomFrom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function getMaxYearGap(currentStreak) {
  if (currentStreak > 50) return 400;
  if (currentStreak >= 31) return 1000;
  return null;
}

function selectCandidatePool(pool, referenceEvent) {
  const maxGap = getMaxYearGap(streak);
  if (maxGap === null) return pool;

  const withinRange = pool.filter(e => Math.abs(e.anio - referenceEvent.anio) <= maxGap);
  if (withinRange.length > 0) return withinRange;

  // Fallback automático: si no quedan eventos en ±400, probamos ±1000 antes de abrir a todo el ciclo
  if (maxGap < 1000) {
    const withinWideRange = pool.filter(e => Math.abs(e.anio - referenceEvent.anio) <= 1000);
    if (withinWideRange.length > 0) return withinWideRange;
  }

  return pool;
}

function clearRoundTimer() {
  if (roundTimer) {
    clearTimeout(roundTimer);
    roundTimer = null;
  }
}

function nextRound() {
  clearRoundTimer();

  if (!eventB) {
    resetCycle();
    eventA = pickRandomFrom(eventos);
    usedEventIds.add(eventA.id);
  } else {
    eventA = eventB;
  }

  let pool = getEligibleEvents(eventA, true);
  if (pool.length === 0) {
    // Se completó el ciclo de eventos disponibles: iniciamos un ciclo nuevo manteniendo eventA
    resetCycle(eventA);
    pool = getEligibleEvents(eventA, true);
    if (pool.length === 0) {
      pool = getEligibleEvents(eventA, false);
    }
  }

  const candidatePool = selectCandidatePool(pool, eventA);
  eventB = pickRandomFrom(candidatePool);
  usedEventIds.add(eventB.id);
  lastPairKey = [eventA.id, eventB.id].sort().join("-");

  renderEventMedia(elMediaA, elImgA, eventA);
  elTitleA.textContent = eventA.titulo;
  elYearA.textContent = formatYear(eventA.anio);

  renderEventMedia(elMediaB, elImgB, eventB);
  elTitleB.textContent = eventB.titulo;
  elYearB.textContent = "???";
  elYearB.classList.add("hidden");

  elCardB.classList.remove("correct", "wrong");
  elFeedback.textContent = "";
  elFeedback.className = "feedback";

  btnAntes.disabled = false;
  btnDespues.disabled = false;
}

function answer(choice) {
  const isTie = eventB.anio === eventA.anio;
  const isBefore = eventB.anio < eventA.anio;
  const isCorrect = isTie || (choice === "antes" && isBefore) || (choice === "despues" && !isBefore);

  elYearB.textContent = formatYear(eventB.anio);
  elYearB.classList.remove("hidden");

  btnAntes.disabled = true;
  btnDespues.disabled = true;

  if (isCorrect) {
    streak++;
    writeStorage(STORAGE_KEYS.streak, streak);
    if (streak > best) {
      best = streak;
      writeStorage(STORAGE_KEYS.best, best);
    }
    elCardB.classList.add("correct");
    elFeedback.textContent = isTie
      ? "¡Empate de año! Se da por buena. Siguiente ronda..."
      : "¡Correcto! Siguiente ronda...";
    elFeedback.classList.add("ok");
    SoundFX.playCorrect();
    updateHUD();

    roundTimer = setTimeout(nextRound, AUTO_NEXT_MS);
  } else {
    lives = 0;
    const lastStreak = streak;
    streak = 0;
    writeStorage(STORAGE_KEYS.streak, 0);
    resetCycle();
    elCardB.classList.add("wrong");
    elFeedback.textContent = `Fallaste: ocurrió ${isBefore ? "antes" : "después"}.`;
    elFeedback.classList.add("bad");
    SoundFX.playWrong();
    updateHUD();

    roundTimer = setTimeout(() => {
      gameArea.style.display = "none";
      gameOver.style.display = "flex";
      finalScore.textContent = `Racha de esta partida: ${lastStreak} · Récord: ${best}.`;
      SoundFX.playGameOver();
    }, AUTO_NEXT_MS);
  }
}

function restartGame() {
  clearRoundTimer();
  streak = 0;
  writeStorage(STORAGE_KEYS.streak, 0);
  lives = MAX_LIVES;
  eventA = null;
  eventB = null;
  lastPairKey = "";
  resetCycle();
  gameOver.style.display = "none";
  gameArea.style.display = "flex";
  updateHUD();
  nextRound();
}

async function loadEventos() {
  try {
    const response = await fetch("data/eventos.json");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    if (Array.isArray(data) && data.length >= 2) {
      eventos = data;
    }
  } catch {
    eventos = [...FALLBACK_EVENTOS];
  }
}

btnAntes.addEventListener("click", () => answer("antes"));
btnDespues.addEventListener("click", () => answer("despues"));
btnRestart.addEventListener("click", restartGame);
btnSound.addEventListener("click", () => {
  SoundFX.toggleMute();
  updateSoundButton();
});

async function init() {
  updateSoundButton();
  updateHUD();
  await loadEventos();
  nextRound();
}

init();
