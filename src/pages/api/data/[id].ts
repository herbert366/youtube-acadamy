import { _Course } from './../../../utils/@types/_Data'
// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next'
import { _Data } from '../../../utils/@types/_Data'
const fs = require('fs')
const courses: _Course[] = require('../../../../data/courses.json')
import coursesRepo from '../../../utils/coursesDB'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<_Data | any>
) {
  if (req.method === 'PUT') {
    const { id } = req.query

    const courseUpdated = coursesRepo.update(id, req.body)

    res.status(201).json(courseUpdated)
  }

  if (req.method === 'DELETE') {
    res.status(200).json({
      hp: 'delete',
    })
  }
}
