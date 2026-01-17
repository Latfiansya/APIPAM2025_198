import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting seed...');

    // ========== SEED USERS ==========
    const hashedPassword = await bcrypt.hash('password123', 10);

    const users = [
        {
            name: 'Ahmad Fauzi',
            email: 'ahmad@takreeb.com',
            password: hashedPassword,
            role: 'Admin' as const,
            xpTotal: 4500,
            level: 12,
            streakDays: 14
        },
        {
            name: 'Siti Aminah',
            email: 'siti@email.com',
            password: hashedPassword,
            role: 'User' as const,
            xpTotal: 1500,
            level: 5,
            streakDays: 7
        },
        {
            name: 'Budi Hartono',
            email: 'budi.h@example.id',
            password: hashedPassword,
            role: 'User' as const,
            xpTotal: 800,
            level: 3,
            streakDays: 3
        },
        {
            name: 'Rina Wijaya',
            email: 'rina.w@takreeb.com',
            password: hashedPassword,
            role: 'User' as const,
            xpTotal: 2200,
            level: 7,
            streakDays: 10
        }
    ];

    for (const user of users) {
        await prisma.user.upsert({
            where: { email: user.email },
            update: {},
            create: user
        });
    }
    console.log('✅ Users seeded');

    // ========== SEED MATERIALS ==========
    const materials = [
        {
            title: 'Al-Ajrumiyyah Chapter 1',
            category: 'Nahwu' as const,
            arabicContent: 'الكَلَامُ هُوَ اللَّفْظُ المُرَكَّبُ المُفِيدُ بِالوَضْعِ',
            translation: 'Kalam adalah lafaz yang tersusun yang memberi faedah menurut wadh (tata aturan)',
            example: 'Contoh: ذَهَبَ زَيْدٌ إِلَى المَدْرَسَةِ'
        },
        {
            title: 'Tashrif Ishtilahi Basic',
            category: 'Shorof' as const,
            arabicContent: 'فَعَلَ - يَفْعُلُ - فَعْلًا',
            translation: 'Pola dasar wazan pertama dalam ilmu Shorof',
            example: 'نَصَرَ - يَنْصُرُ - نَصْرًا (menolong)'
        },
        {
            title: 'Daily Conversations 101',
            category: 'Vocabulary' as const,
            arabicContent: 'كِتَابٌ، قَلَمٌ، مَدْرَسَةٌ',
            translation: 'Buku, Pena, Sekolah',
            example: 'أَنَا أَقْرَأُ كِتَابًا - Saya membaca buku'
        },
        {
            title: 'Tajweed Rules Part 1',
            category: 'Quranic' as const,
            arabicContent: 'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَـٰلَمِينَ',
            translation: 'Segala puji bagi Allah, Tuhan semesta alam',
            example: 'Analisis i\'rab: الحمد = Mubtada, لله = Khabar'
        },
        {
            title: 'Introduction to Nahwu',
            category: 'Nahwu' as const,
            arabicContent: 'الإِسْمُ وَالفِعْلُ وَالحَرْفُ',
            translation: 'Isim (kata benda), Fi\'il (kata kerja), dan Harf (huruf/partikel)',
            example: 'Isim: كِتَاب، Fi\'il: كَتَبَ، Harf: فِي'
        }
    ];

    for (const material of materials) {
        await prisma.material.create({
            data: material
        });
    }
    console.log('✅ Materials seeded');

    // ========== SEED VOCABULARY ==========
    const vocabularies = [
        { arabic: 'كِتَابٌ', latin: 'Kitābun', meaning: 'Buku', category: 'Objects' },
        { arabic: 'قَلَمٌ', latin: 'Qalamun', meaning: 'Pena', category: 'Objects' },
        { arabic: 'مَدْرَسَةٌ', latin: 'Madrasatun', meaning: 'Sekolah', category: 'Places' },
        { arabic: 'بَيْتٌ', latin: 'Baytun', meaning: 'Rumah', category: 'Places' },
        { arabic: 'كُرْسِيٌّ', latin: 'Kursiyyun', meaning: 'Kursi', category: 'Objects' }
    ];

    for (const vocab of vocabularies) {
        await prisma.vocabulary.create({
            data: vocab
        });
    }
    console.log('✅ Vocabulary seeded');

    // ========== SEED BADGES ==========
    const badges = [
        { name: 'Fast Learner', description: 'Complete 5 lessons in one day', iconName: 'EmojiEvents', color: '#CA8A04' },
        { name: 'Brainy Bird', description: 'Score 100% on 3 quizzes', iconName: 'Psychology', color: '#7E22CE' },
        { name: 'Word Master', description: 'Learn 100 vocabulary words', iconName: 'Book', color: '#3B82F6' }
    ];

    for (const badge of badges) {
        await prisma.badge.create({
            data: badge
        });
    }
    console.log('✅ Badges seeded');

    console.log('🎉 Seed completed successfully!');
}

main()
    .catch((e) => {
        console.error('❌ Seed failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
