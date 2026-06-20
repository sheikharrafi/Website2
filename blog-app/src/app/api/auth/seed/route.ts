import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectToDatabase } from '@/lib/mongodb';
import Admin from '@/models/Admin';
import SiteSettings from '@/models/SiteSettings';

export async function GET() {
  try {
    await connectToDatabase();

    const existingAdmin = await Admin.findOne({ email: process.env.ADMIN_EMAIL });

    if (existingAdmin) {
      return NextResponse.json({ message: 'Admin already exists' });
    }

    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', 12);

    await Admin.create({
      name: 'Admin',
      email: process.env.ADMIN_EMAIL || 'admin@blog.com',
      password: hashedPassword,
      bio: 'Blog Administrator',
    });

    const existingSettings = await SiteSettings.findOne();
    if (!existingSettings) {
      await SiteSettings.create({
        siteName: 'My Personal Blog',
        siteDescription: 'Thoughts, stories and ideas',
        contactEmail: process.env.ADMIN_EMAIL || 'admin@blog.com',
      });
    }

    return NextResponse.json({ message: 'Admin created successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
