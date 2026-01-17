import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  try {
    console.log('Seeding database...');

    // Clear existing data
    await prisma.article.deleteMany({});
    await prisma.fetchLog.deleteMany({});

    // Sample articles matching the News API schema
    const articles = [
      {
        title: 'AI Revolution: How Machine Learning is Transforming Content Discovery',
        description: 'Natural language processing techniques are reshaping how we consume and organize information online, making content discovery more intuitive than ever.',
        url: 'https://example.com/ai-revolution',
        author: 'Sarah Chen',
        image: 'https://via.placeholder.com/640x360?text=AI',
        language: 'en',
        category: ['technology'],
        published: new Date('2026-01-17')
      },
      {
        title: 'Global Markets React to New Economic Policies',
        description: 'Stock markets worldwide showed mixed reactions as central banks announced coordinated efforts to stabilize currency fluctuations.',
        url: 'https://example.com/global-markets',
        author: 'Michael Torres',
        image: 'https://via.placeholder.com/640x360?text=Markets',
        language: 'en',
        category: ['business'],
        published: new Date('2026-01-16')
      },
      {
        title: 'Breakthrough in Quantum Computing Achieves New Milestone',
        description: 'Researchers demonstrate quantum supremacy in practical applications, opening doors for cryptography and drug discovery.',
        url: 'https://example.com/quantum-breakthrough',
        author: 'Dr. Elena Vasquez',
        image: 'https://via.placeholder.com/640x360?text=Quantum',
        language: 'en',
        category: ['science'],
        published: new Date('2026-01-16')
      },
      {
        title: 'New Study Reveals Benefits of Mediterranean Diet',
        description: 'Long-term research confirms significant cardiovascular benefits from traditional Mediterranean eating patterns.',
        url: 'https://example.com/mediterranean-diet',
        author: 'Dr. James Wilson',
        image: 'https://via.placeholder.com/640x360?text=Health',
        language: 'en',
        category: ['health'],
        published: new Date('2026-01-15')
      },
      {
        title: 'Climate Summit Reaches Historic Agreement',
        description: 'World leaders commit to ambitious carbon reduction targets in landmark environmental accord.',
        url: 'https://example.com/climate-summit',
        author: 'Amanda Foster',
        image: 'https://via.placeholder.com/640x360?text=Climate',
        language: 'en',
        category: ['world'],
        published: new Date('2026-01-15')
      },
      {
        title: 'Tech Giants Unveil Next-Generation Devices',
        description: 'Annual consumer electronics showcase features revolutionary wearables and smart home innovations.',
        url: 'https://example.com/tech-devices',
        author: 'Ryan Park',
        image: 'https://via.placeholder.com/640x360?text=Tech',
        language: 'en',
        category: ['technology'],
        published: new Date('2026-01-14')
      }
    ];

    const created = await prisma.article.createMany({
      data: articles,
      skipDuplicates: true
    });

    console.log(`Created ${created.count} articles`);

    await prisma.fetchLog.create({
      data: {
        status: 'success',
        itemCount: created.count,
        error: undefined
      }
    });

    console.log('Seeding complete');
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
