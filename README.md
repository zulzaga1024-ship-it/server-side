# Server Side API Project

Энэхүү project нь Node.js, Express.js болон MySQL ашиглан хийсэн server side API юм. Project-ийн гол зорилго нь өгөгдлийн сантай холбогдож, хүснэгтийн мэдээллийг авах, нэмэх, засах, устгах CRUD үйлдлүүдийг хийхэд оршино. API нь backend талд ажиллаж, хэрэглэгчээс ирсэн хүсэлтийг авч MySQL database руу дамжуулан өгөгдөлтэй ажиллана.

Энэ project-д `app.js` файл дээр server-ийн үндсэн тохиргоо болон route-уудыг бичсэн. `db/connection.js` файл дээр MySQL database-тэй холбогдох хэсгийг тусад нь хийсэн. Ингэснээр код илүү цэгцтэй, ойлгомжтой болсон. Мөн `package.json` файл нь project-д ашигласан package болон ажиллуулах script-үүдийг хадгална.

API дээр GET, POST, PUT, DELETE method-уудыг ашигласан. GET нь мэдээлэл авах, POST нь шинэ мэдээлэл нэмэх, PUT нь мэдээлэл засах, DELETE нь мэдээлэл устгах үүрэгтэй. Энэ project-ийг ажиллуулахын тулд эхлээд package-уудыг суулгаж, дараа нь server-ээ асаана. Server ажилласны дараа Postman ашиглан API хүсэлтүүдийг шалгаж болно.

## Ашигласан технологи

- Node.js
- Express.js
- MySQL
- CORS
- Nodemon
- Postman

## Ажиллуулах команд

```bash
npm install
npm start
