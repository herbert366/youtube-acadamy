export type _Lesson = {
  id: string
  name?: string
}

export type _Course = {
  id: number
  name: string
  thumb?: string
  lessons: _Lesson[]
  dateUpdated?: string
}

export type _Data = {
  courses: _Course[]
}
