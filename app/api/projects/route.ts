import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { z } from 'zod'

const createProjectSchema = z.object({
  name: z.string().min(1, 'Project name is required'),
  description: z.string().optional(),
  originalImage: z.string().optional(),
  userId: z.string().optional()
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = createProjectSchema.parse(body)

    // For demo purposes, we'll create a default user if none provided
    let userId = validatedData.userId
    if (!userId) {
      const defaultUser = await db.user.upsert({
        where: { email: 'demo@chibi-chitra.com' },
        update: {},
        create: {
          email: 'demo@chibi-chitra.com',
          name: 'Demo User'
        }
      })
      userId = defaultUser.id
    }

    const project = await db.project.create({
      data: {
        name: validatedData.name,
        description: validatedData.description,
        originalImage: validatedData.originalImage,
        userId: userId,
        status: 'PENDING'
      }
    })

    return NextResponse.json(project)
  } catch (error) {
    console.error('Error creating project:', error)
    return NextResponse.json(
      { error: 'Failed to create project', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    const projects = await db.project.findMany({
      where: userId ? { userId } : {},
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(projects)
  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    )
  }
}