let f_name = "Apurv"
undefined

f_name.length
5

f_name
'Apurv'

f_name[2]
'u'

f_name.at(3)
'r'

f_name.at(-1)
'v'

f_name.toUpperCase()
'APURV'

f_name.toLowerCase()
'apurv'

let city = "  Mumbai  "
undefined

city
'  Mumbai  '

city.trim()
'Mumbai'

city.slice(2, 5)
'Mum'

city.slice(-4)
'ai  '

f_name.endsWith("v")
true

f_name.endsWith("V")
false

f_name.endsWith("s")
false

f_name.startsWith("A")
true

f_name.startsWith("a")
false

f_name.startsWith("h")
false

let subject = "java"
undefined

subject
'java'

subject.replace("java", "javascript")
'javascript'

let cities = ["Mumbai","Pune","Nashik","Kharghar"]
undefined

cities
[ 'Mumbai', 'Pune', 'Nashik', 'Kharghar' ]

cities[1]
'Pune'

cities.length
4

cities[cities.length-1]
'Kharghar'

cities[cities.length-2]
'Nashik'

cities[2] = "Panvel"
'Panvel'

cities
[ 'Mumbai', 'Pune', 'Panvel', 'Kharghar' ]

cities.push("Dadar")
5

cities
[ 'Mumbai', 'Pune', 'Panvel', 'Kharghar', 'Dadar' ]

cities.pop()
'Dadar'

cities
[ 'Mumbai', 'Pune', 'Panvel', 'Kharghar' ]

cities.indexOf("Panvel")
2

let Fruit = ["Mango","Apple"]
undefined

Fruit
[ 'Mango', 'Apple' ]

let Vegetable = ["Carrot","Potato"]
undefined

Vegetable
[ 'Carrot', 'Potato' ]

Fruit.concat(Vegetable)
[ 'Mango', 'Apple', 'Carrot', 'Potato' ]