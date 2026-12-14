// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import { _Data } from '../../../utils/@types/_Data'
const fs = require('fs')
const courses = require('../../../../data/courses.json')

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<_Data | any>
) {
  if (req.method === 'GET') {
    res.status(200).json({
      courses,
    })
  }

  if (req.method === 'POST') {
    try {
      const newCourse = [...courses, req.body]

      fs.writeFileSync('data/courses.json', JSON.stringify(newCourse, null, 2))

      res.status(201).json({ courses: newCourse })
    } catch (error) {
      res.status(500).json({ result: false })
    }
  }
  if (req.method === 'DELETE') {
    res.status(200).json({
      hp: 'delete',
    })
  }
}
