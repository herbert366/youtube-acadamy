const fs = require('fs')

// courses in JSON file for simplicity, store in a db for production applications
let courses = require('../../data/courses.json')

const coursesRepo = {
  getAll: () => courses,
  getById: id => courses.find(x => x.id.toString() === id.toString()),
  find: x => courses.find(x),
  create,
  update,
  delete: _delete,
}

function create(course) {
  // generate new course id
  course.id = courses.length ? Math.max(...courses.map(x => x.id)) + 1 : 1

  // set date created and updated
  course.dateCreated = new Date().toISOString()
  course.dateUpdated = new Date().toISOString()

  // add and save course
  courses.push(course)
  saveData()
}

function update(id, params) {
  const course = courses.find(x => x.id.toString() === id.toString())

  // set date updated
  course.dateUpdated = new Date().toISOString()

  // update and save
  Object.assign(course, params)
  saveData()

  return course
}

// prefixed with underscore '_' because 'delete' is a reserved word in javascript
function _delete(id) {
  // filter out deleted course and save
  courses = courses.filter(x => x.id.toString() !== id.toString())
  saveData()
}

// private helper functions

function saveData() {
  fs.writeFileSync('data/courses.json', JSON.stringify(courses, null, 4))
}

export default coursesRepo
