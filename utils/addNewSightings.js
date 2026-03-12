import path from 'node:path'
import fs from 'node:fs/promises'
import { getData } from './getData.js'
import sanitize from 'sanitize-html'

export async function addNewSightings(newSighting) {
    try {
        const sightings = await getData()
        sightings.push(newSighting)
        const newPath = path.join('data', 'data.json')
        await fs.writeFile(newPath, JSON.stringify(sightings, null, 2), 'utf8')

    } catch (error) {
        throw new Error(error)
    }
}   