import { NextResponse } from 'next/server';
import { getDb, PRESCRIPTIONS_COLLECTION } from '@/lib/mongodb';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const uid = searchParams.get('uid')?.trim();

    if (!uid) {
        return NextResponse.json({ message: 'uid query parameter is required' }, { status: 400 });
    }

    try {
        const db = await getDb();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const raw = await db
            .collection(PRESCRIPTIONS_COLLECTION)
            .find({ patientId: { $regex: new RegExp(`^${uid}$`, 'i') } })
            .sort({ createdAt: -1 })
            .toArray();

        if (raw.length === 0) {
            return NextResponse.json({ patient: null, prescriptions: [] });
        }

        // Serialize ObjectId + Date fields
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const prescriptions = raw.map((doc: any) => ({
            ...doc,
            _id: doc._id.toString(),
            sharedAt: doc.sharedAt ? new Date(doc.sharedAt).toISOString() : null,
            createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
            updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
        }));

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const first: any = prescriptions[0];

        const patient = {
            _id: `patient-${uid}`,
            uniqueId: first.patientId,
            name: first.patientName,
            age: null,
            gender: null,
            phone: null,
            prescriptions,
        };

        return NextResponse.json({ patient, prescriptions });
    } catch (error) {
        console.error('[GET /api/patients/search]', error);
        return NextResponse.json(
            { message: 'Failed to search patient', error: String(error) },
            { status: 500 }
        );
    }
}
