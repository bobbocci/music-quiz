// Brani per tema: "Titolo|Artista|Anno originale", uno per riga.
// Nei temi con film:true il formato è "Film|Brano|Artista|Anno del film": si indovina il film.
window.T = {
  "70": {n:"Anni '70", d:"Disco, rock e cantautori", s:`Bohemian Rhapsody|Queen|1975
Hotel California|Eagles|1976
Stayin' Alive|Bee Gees|1977
Dancing Queen|ABBA|1976
Le Freak|Chic|1978
I Will Survive|Gloria Gaynor|1978
Imagine|John Lennon|1971
Superstition|Stevie Wonder|1972
Go Your Own Way|Fleetwood Mac|1977
Heart of Glass|Blondie|1978
Y.M.C.A.|Village People|1978
Bennie and the Jets|Elton John|1973
Let It Be|The Beatles|1970
Wish You Were Here|Pink Floyd|1975
Born to Run|Bruce Springsteen|1975
September|Earth, Wind & Fire|1978
Rivers of Babylon|Boney M.|1978
Hot Stuff|Donna Summer|1979
Highway to Hell|AC/DC|1979
Dream On|Aerosmith|1973
Don't Stop Me Now|Queen|1978
Another Brick in the Wall|Pink Floyd|1979
Pensiero stupendo|Patty Pravo|1978
Ti amo|Umberto Tozzi|1977
Gianna|Rino Gaetano|1978
Emozioni|Lucio Battisti|1970
Sara|Antonello Venditti|1978`},
  "80": {n:"Anni '80", d:"Synth, pop e grandi ritornelli", s:`Billie Jean|Michael Jackson|1982
Like a Virgin|Madonna|1984
Take On Me|a-ha|1985
Sweet Child O' Mine|Guns N' Roses|1987
Livin' on a Prayer|Bon Jovi|1986
Don't You (Forget About Me)|Simple Minds|1985
Girls Just Want to Have Fun|Cyndi Lauper|1983
Every Breath You Take|The Police|1983
Wake Me Up Before You Go-Go|Wham!|1984
Footloose|Kenny Loggins|1984
Eye of the Tiger|Survivor|1982
Africa|Toto|1982
Tainted Love|Soft Cell|1981
Sweet Dreams (Are Made of This)|Eurythmics|1983
Under Pressure|Queen|1981
Purple Rain|Prince|1984
With or Without You|U2|1987
Never Gonna Give You Up|Rick Astley|1987
Faith|George Michael|1987
Jump|Van Halen|1984
Relax|Frankie Goes to Hollywood|1983
The Final Countdown|Europe|1986
Vamos a la playa|Righeira|1983
Self Control|Raf|1984
Maledetta primavera|Loretta Goggi|1981
Gloria|Umberto Tozzi|1979
Centro di gravità permanente|Franco Battiato|1981`},
  "90": {n:"Anni '90", d:"Grunge, eurodance, boy band", s:`Smells Like Teen Spirit|Nirvana|1991
Wonderwall|Oasis|1995
Wannabe|Spice Girls|1996
...Baby One More Time|Britney Spears|1998
Losing My Religion|R.E.M.|1991
Zombie|The Cranberries|1994
No Scrubs|TLC|1999
Bitter Sweet Symphony|The Verve|1997
Creep|Radiohead|1992
I Want It That Way|Backstreet Boys|1999
Gangsta's Paradise|Coolio|1995
What Is Love|Haddaway|1993
Rhythm Is a Dancer|Snap!|1992
Blue (Da Ba Dee)|Eiffel 65|1998
Ironic|Alanis Morissette|1995
Vogue|Madonna|1990
Black or White|Michael Jackson|1991
Torn|Natalie Imbruglia|1997
Livin' la Vida Loca|Ricky Martin|1999
Macarena|Los del Rio|1995
My Heart Will Go On|Céline Dion|1997
Children|Robert Miles|1995
Freed from Desire|Gala|1996
The Rhythm of the Night|Corona|1993
Gli spari sopra|Vasco Rossi|1993
50 Special|Lùnapop|1999
Penso positivo|Jovanotti|1994`},
  "00": {n:"Anni 2000", d:"R&B, indie e pop elettronico", s:`Crazy in Love|Beyoncé|2003
Hey Ya!|OutKast|2003
Seven Nation Army|The White Stripes|2003
Mr. Brightside|The Killers|2004
Umbrella|Rihanna|2007
Toxic|Britney Spears|2004
In da Club|50 Cent|2003
Hips Don't Lie|Shakira|2006
Clocks|Coldplay|2002
Rehab|Amy Winehouse|2006
Poker Face|Lady Gaga|2008
I Gotta Feeling|Black Eyed Peas|2009
Crazy|Gnarls Barkley|2006
Lose Yourself|Eminem|2002
Can't Get You Out of My Head|Kylie Minogue|2001
Single Ladies (Put a Ring on It)|Beyoncé|2008
Yeah!|Usher|2004
Viva la Vida|Coldplay|2008
Since U Been Gone|Kelly Clarkson|2004
Complicated|Avril Lavigne|2002
Hung Up|Madonna|2005
Feel Good Inc.|Gorillaz|2005
Tu es foutu|In-Grid|2003
Sere nere|Tiziano Ferro|2003
Salirò|Daniele Silvestri|2002`},
  "sanremo": {n:"Sanremo", d:"Dal Festival, ieri e oggi", s:`Nel blu dipinto di blu|Domenico Modugno|1958
Ciao amore ciao|Luigi Tenco|1967
Perdere l'amore|Massimo Ranieri|1988
Si può dare di più|Gianni Morandi, Enrico Ruggeri, Umberto Tozzi|1987
Uomini soli|Pooh|1990
Vacanze romane|Matia Bazar|1983
Sarà perché ti amo|Ricchi e Poveri|1981
Felicità|Al Bano & Romina Power|1982
La solitudine|Laura Pausini|1993
Almeno tu nell'universo|Mia Martini|1989
Quello che le donne non dicono|Fiorella Mannoia|1987
La terra dei cachi|Elio e le Storie Tese|1996
Vita spericolata|Vasco Rossi|1983
Adesso tu|Eros Ramazzotti|1986
Chiamami ancora amore|Roberto Vecchioni|2011
L'essenziale|Marco Mengoni|2013
Due vite|Marco Mengoni|2023
Occidentali's Karma|Francesco Gabbani|2017
Grande amore|Il Volo|2015
Soldi|Mahmood|2019
Fai rumore|Diodato|2020
Zitti e buoni|Måneskin|2021
Musica leggerissima|Colapesce & Dimartino|2021
Brividi|Mahmood & Blanco|2022
Cenere|Lazza|2023
La noia|Angelina Mango|2024
Balorda nostalgia|Olly|2025`},
  "ita": {n:"Italiani", d:"Classici della musica italiana", s:`Albachiara|Vasco Rossi|1979
La donna cannone|Francesco De Gregori|1983
Azzurro|Adriano Celentano|1968
Il cielo in una stanza|Mina|1960
Caruso|Lucio Dalla|1986
Certe notti|Ligabue|1995
Sapore di sale|Gino Paoli|1963
L'ombelico del mondo|Jovanotti|1995
Generale|Francesco De Gregori|1978
Bocca di rosa|Fabrizio De André|1967
Il ragazzo della via Gluck|Adriano Celentano|1966
Nessuno mi può giudicare|Caterina Caselli|1966
Grande grande grande|Mina|1972
La cura|Franco Battiato|1996
Bella stronza|Marco Masini|1995
Non me lo so spiegare|Tiziano Ferro|2003
Mare mare|Luca Carboni|1992
Piccola stella senza cielo|Ligabue|1990
Bello e impossibile|Gianna Nannini|1986
Notte prima degli esami|Antonello Venditti|1984
Roma capoccia|Antonello Venditti|1972
4/3/1943|Lucio Dalla|1971
Il mio canto libero|Lucio Battisti|1972
La canzone del sole|Lucio Battisti|1971
Vivere|Vasco Rossi|1993
Una carezza in un pugno|Adriano Celentano|1968`},
  "rock": {n:"Rock", d:"Chitarre e riff leggendari", s:`Back in Black|AC/DC|1980
Smoke on the Water|Deep Purple|1972
(I Can't Get No) Satisfaction|The Rolling Stones|1965
Paranoid|Black Sabbath|1970
Enter Sandman|Metallica|1991
Thunderstruck|AC/DC|1990
Paint It Black|The Rolling Stones|1966
Born in the U.S.A.|Bruce Springsteen|1984
Should I Stay or Should I Go|The Clash|1982
Basket Case|Green Day|1994
Killing in the Name|Rage Against the Machine|1992
Welcome to the Jungle|Guns N' Roses|1987
Purple Haze|Jimi Hendrix|1967
Whole Lotta Love|Led Zeppelin|1969
Rock and Roll All Nite|KISS|1975
Come as You Are|Nirvana|1991
Black Hole Sun|Soundgarden|1994
Under the Bridge|Red Hot Chili Peppers|1991
Everlong|Foo Fighters|1997
Sunday Bloody Sunday|U2|1983
Born to Be Wild|Steppenwolf|1968
Another One Bites the Dust|Queen|1980
Layla|Derek & The Dominos|1970
Seven Nation Army|The White Stripes|2003
Bring Me to Life|Evanescence|2003`},
  "pop": {n:"Pop", d:"Le hit che conoscono tutti", s:`Shape of You|Ed Sheeran|2017
Blinding Lights|The Weeknd|2019
Uptown Funk|Mark Ronson|2014
Rolling in the Deep|Adele|2010
Bad Romance|Lady Gaga|2009
Shake It Off|Taylor Swift|2014
Happy|Pharrell Williams|2013
Levitating|Dua Lipa|2020
Thriller|Michael Jackson|1982
As It Was|Harry Styles|2022
Flowers|Miley Cyrus|2023
Someone Like You|Adele|2011
Firework|Katy Perry|2010
Diamonds|Rihanna|2012
Despacito|Luis Fonsi|2017
Get Lucky|Daft Punk|2013
Call Me Maybe|Carly Rae Jepsen|2011
Sorry|Justin Bieber|2015
bad guy|Billie Eilish|2019
Espresso|Sabrina Carpenter|2024
Watermelon Sugar|Harry Styles|2019
Halo|Beyoncé|2008
Roar|Katy Perry|2013
Counting Stars|OneRepublic|2013
Can't Stop the Feeling!|Justin Timberlake|2016`},
  "pop2": {n:"Pop internazionale", d:"Altre hit globali, niente italiani", s:`Hello|Adele|2015
We Found Love|Rihanna|2011
Shallow|Lady Gaga|2018
Teenage Dream|Katy Perry|2010
Dark Horse|Katy Perry|2013
Love Story|Taylor Swift|2008
Blank Space|Taylor Swift|2014
Anti-Hero|Taylor Swift|2022
Perfect|Ed Sheeran|2017
Thinking Out Loud|Ed Sheeran|2014
New Rules|Dua Lipa|2017
Starboy|The Weeknd|2016
Save Your Tears|The Weeknd|2020
Stay|The Kid LAROI|2021
drivers license|Olivia Rodrigo|2021
good 4 u|Olivia Rodrigo|2021
Wrecking Ball|Miley Cyrus|2013
Party in the U.S.A.|Miley Cyrus|2009
Baby|Justin Bieber|2010
Love Yourself|Justin Bieber|2015
Grenade|Bruno Mars|2010
Just the Way You Are|Bruno Mars|2010
Locked Out of Heaven|Bruno Mars|2012
Die With A Smile|Lady Gaga|2024
Sugar|Maroon 5|2014
Moves Like Jagger|Maroon 5|2011
Rather Be|Clean Bandit|2014
Cheap Thrills|Sia|2016
Chandelier|Sia|2014
Royals|Lorde|2013
Riptide|Vance Joy|2013
Somebody That I Used to Know|Gotye|2011
Pompeii|Bastille|2013
Stressed Out|Twenty One Pilots|2015
Believer|Imagine Dragons|2017
Radioactive|Imagine Dragons|2012
Rockstar|Post Malone|2017
Sunflower|Post Malone|2018
Señorita|Shawn Mendes|2019
Havana|Camila Cabello|2017
Waka Waka (This Time for Africa)|Shakira|2010
Bad Habits|Ed Sheeran|2021
Cruel Summer|Taylor Swift|2019
Greedy|Tate McRae|2023
Houdini|Dua Lipa|2023
Birds of a Feather|Billie Eilish|2024
Ocean Eyes|Billie Eilish|2015
Pumped Up Kicks|Foster the People|2010
Cry Me a River|Justin Timberlake|2002`},
  "soul": {n:"R&B, Soul & Rap", d:"Black music dagli anni '60 a oggi", s:`Respect|Aretha Franklin|1967
What's Going On|Marvin Gaye|1971
Ain't No Mountain High Enough|Marvin Gaye & Tammi Terrell|1967
I Got You (I Feel Good)|James Brown|1965
Let's Stay Together|Al Green|1971
Stand by Me|Ben E. King|1961
My Girl|The Temptations|1964
(Sittin' On) The Dock of the Bay|Otis Redding|1968
Ain't No Sunshine|Bill Withers|1971
Ain't Nobody|Chaka Khan|1983
Rock with You|Michael Jackson|1979
Kiss|Prince & The Revolution|1986
I Wanna Dance with Somebody (Who Loves Me)|Whitney Houston|1987
No Diggity|Blackstreet|1996
Waterfalls|TLC|1995
Killing Me Softly with His Song|Fugees|1996
Doo Wop (That Thing)|Lauryn Hill|1998
California Love|2Pac|1995
Juicy|The Notorious B.I.G.|1994
Still D.R.E.|Dr. Dre|1999
Ms. Jackson|OutKast|2000
Say My Name|Destiny's Child|1999
Get Ur Freak On|Missy Elliott|2001
Fallin'|Alicia Keys|2001
Back to Black|Amy Winehouse|2006
Empire State of Mind|JAY-Z|2009
Gold Digger|Kanye West|2005
Hotline Bling|Drake|2015
HUMBLE.|Kendrick Lamar|2017
Redbone|Childish Gambino|2016`},
  "film": {n:"Film e colonne sonore", d:"Indovina il film dalla musica", film:true, s:`Titanic|My Heart Will Go On|Céline Dion|1997
Il buono, il brutto, il cattivo|The Good, the Bad and the Ugly|Ennio Morricone|1966
C'era una volta il West|Once Upon a Time in the West|Ennio Morricone|1968
Nuovo Cinema Paradiso|Cinema Paradiso|Ennio Morricone|1988
Il Padrino|Love Theme from The Godfather|Nino Rota|1972
Guerre stellari|Star Wars (Main Title)|John Williams|1977
Indiana Jones|Raiders March|John Williams|1981
E.T. l'extra-terrestre|Flying Theme|John Williams|1982
Jurassic Park|Theme from Jurassic Park|John Williams|1993
Harry Potter|Hedwig's Theme|John Williams|2001
Il gladiatore|Now We Are Free|Hans Zimmer|2000
Pirati dei Caraibi|He's a Pirate|Klaus Badelt|2003
Inception|Time|Hans Zimmer|2010
Interstellar|Cornfield Chase|Hans Zimmer|2014
Il re leone|Can You Feel the Love Tonight|Elton John|1994
Rocky|Gonna Fly Now|Bill Conti|1976
Top Gun|Danger Zone|Kenny Loggins|1986
Dirty Dancing|(I've Had) The Time of My Life|Bill Medley & Jennifer Warnes|1987
Ghostbusters|Ghostbusters|Ray Parker Jr.|1984
Grease|You're the One That I Want|John Travolta & Olivia Newton-John|1978
La febbre del sabato sera|Stayin' Alive|Bee Gees|1977
Pulp Fiction|Misirlou|Dick Dale & His Del-Tones|1994
Le iene|Stuck in the Middle with You|Stealers Wheel|1992
Guardia del corpo|I Will Always Love You|Whitney Houston|1992
Ritorno al futuro|The Power of Love|Huey Lewis & The News|1985
Flashdance|Flashdance... What a Feeling|Irene Cara|1983
Pretty Woman|Oh, Pretty Woman|Roy Orbison|1990
Frozen|Let It Go|Idina Menzel|2013
La La Land|City of Stars|Ryan Gosling|2016
Il favoloso mondo di Amélie|Comptine d'un autre été, l'après-midi|Yann Tiersen|2001
Skyfall|Skyfall|Adele|2012
Trainspotting|Born Slippy .NUXX|Underworld|1996
Kill Bill|Bang Bang (My Baby Shot Me Down)|Nancy Sinatra|2003
Shrek|I'm a Believer|Smash Mouth|2001
Ufficiale e gentiluomo|Up Where We Belong|Joe Cocker & Jennifer Warnes|1982
Il tempo delle mele|Reality|Richard Sanderson|1980
Armageddon|I Don't Want to Miss a Thing|Aerosmith|1998
8 Mile|Lose Yourself|Eminem|2002
La vita è bella|La vita è bella|Nicola Piovani|1997
Il postino|Il postino|Luis Bacalov|1994
Profondo rosso|Profondo rosso|Goblin|1975
La Pantera Rosa|The Pink Panther Theme|Henry Mancini|1963
Colazione da Tiffany|Moon River|Henry Mancini|1961`},
  "dance": {n:"Disco & Dance", d:"Dalla disco alla house", s:`Le Freak|Chic|1978
Daddy Cool|Boney M.|1976
Funkytown|Lipps Inc.|1980
I Feel Love|Donna Summer|1977
Gimme! Gimme! Gimme! (A Man After Midnight)|ABBA|1979
Rhythm Is a Dancer|Snap!|1992
What Is Love|Haddaway|1993
Blue (Da Ba Dee)|Eiffel 65|1998
Freed from Desire|Gala|1996
Around the World|Daft Punk|1997
One More Time|Daft Punk|2000
Sandstorm|Darude|1999
Titanium|David Guetta|2011
Levels|Avicii|2011
Wake Me Up|Avicii|2013
Don't Start Now|Dua Lipa|2019
Children|Robert Miles|1995
Better Off Alone|Alice Deejay|1998
Infinity 2008|Guru Josh Project|2008
The Rhythm of the Night|Corona|1993
Music Sounds Better with You|Stardust|1998
Lady (Hear Me Tonight)|Modjo|2000
September|Earth, Wind & Fire|1978
Gonna Make You Sweat (Everybody Dance Now)|C+C Music Factory|1990`},
};
