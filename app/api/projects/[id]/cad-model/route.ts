import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: projectId } = await params

    // Get project from database
    const project = await db.project.findUnique({
      where: { id: projectId }
    })

    if (!project) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }

    if (!project.animeImage || project.status !== 'COMPLETED') {
      return NextResponse.json(
        { error: 'CAD model not ready' },
        { status: 400 }
      )
    }

    // Generate a simple STL file content for demo purposes
    // In a real implementation, this would be an actual 3D model file
    const stlContent = generateSTLContent(project.name)

    // Create response with file download
    const response = new NextResponse(stlContent, {
      status: 200,
      headers: {
        'Content-Type': 'application/octet-stream',
        'Content-Disposition': `attachment; filename="${project.name.replace(/\s+/g, '-').toLowerCase()}.stl"`,
        'Content-Length': stlContent.length.toString(),
      },
    })

    return response
  } catch (error) {
    console.error('Error downloading CAD model:', error)
    return NextResponse.json(
      { error: 'Failed to download CAD model' },
      { status: 500 }
    )
  }
}

function generateSTLContent(projectName: string): string {
  // Generate a simple STL ASCII format file for demo purposes
  // This creates a basic cube shape as a placeholder
  return `solid ${projectName}
  facet normal 0.0 0.0 1.0
    outer loop
      vertex 0.0 0.0 0.0
      vertex 50.0 0.0 0.0
      vertex 50.0 50.0 0.0
    endloop
  endfacet
  facet normal 0.0 0.0 1.0
    outer loop
      vertex 0.0 0.0 0.0
      vertex 50.0 50.0 0.0
      vertex 0.0 50.0 0.0
    endloop
  endfacet
  facet normal 0.0 0.0 -1.0
    outer loop
      vertex 0.0 0.0 10.0
      vertex 0.0 50.0 10.0
      vertex 50.0 50.0 10.0
    endloop
  endfacet
  facet normal 0.0 0.0 -1.0
    outer loop
      vertex 0.0 0.0 10.0
      vertex 50.0 50.0 10.0
      vertex 50.0 0.0 10.0
    endloop
  endfacet
  facet normal 0.0 1.0 0.0
    outer loop
      vertex 0.0 50.0 0.0
      vertex 50.0 50.0 0.0
      vertex 50.0 50.0 10.0
    endloop
  endfacet
  facet normal 0.0 1.0 0.0
    outer loop
      vertex 0.0 50.0 0.0
      vertex 50.0 50.0 10.0
      vertex 0.0 50.0 10.0
    endloop
  endfacet
  facet normal 0.0 -1.0 0.0
    outer loop
      vertex 0.0 0.0 0.0
      vertex 50.0 0.0 10.0
      vertex 50.0 0.0 0.0
    endloop
  endfacet
  facet normal 0.0 -1.0 0.0
    outer loop
      vertex 0.0 0.0 0.0
      vertex 0.0 0.0 10.0
      vertex 50.0 0.0 10.0
    endloop
  endfacet
  facet normal 1.0 0.0 0.0
    outer loop
      vertex 50.0 0.0 0.0
      vertex 50.0 50.0 0.0
      vertex 50.0 50.0 10.0
    endloop
  endfacet
  facet normal 1.0 0.0 0.0
    outer loop
      vertex 50.0 0.0 0.0
      vertex 50.0 50.0 10.0
      vertex 50.0 0.0 10.0
    endloop
  endfacet
  facet normal -1.0 0.0 0.0
    outer loop
      vertex 0.0 0.0 0.0
      vertex 0.0 0.0 10.0
      vertex 0.0 50.0 10.0
    endloop
  endfacet
  facet normal -1.0 0.0 0.0
    outer loop
      vertex 0.0 0.0 0.0
      vertex 0.0 50.0 10.0
      vertex 0.0 50.0 0.0
    endloop
  endfacet
endsolid ${projectName}
`
}