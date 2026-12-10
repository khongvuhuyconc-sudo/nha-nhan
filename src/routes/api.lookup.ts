import { createFileRoute } from '@tanstack/react-router'
import { and, eq } from 'drizzle-orm'

import { db } from '../../db/index'
import { bookings } from '../../db/schema'
import { phoneKey, staffBySlug } from '@/lib/khuy'

// Customers look up their own request with BOTH the reference code and the phone
// number used when booking. Wrong code or wrong phone gives the same answer, so
// nobody can probe for other people's bookings.
export const Route = createFileRoute('/api/lookup')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const params = new URL(request.url).searchParams
        const reference = (params.get('reference') ?? '').trim().toUpperCase()
        const key = phoneKey(params.get('phone') ?? '')
        if (!/^KC-[A-Z0-9]{6}$/.test(reference) || !key)
          return Response.json(
            { error: 'Vui lòng nhập đúng mã yêu cầu (KC-XXXXXX) và số điện thoại đã đặt.' },
            { status: 400 },
          )

        const [row] = await db
          .select()
          .from(bookings)
          .where(and(eq(bookings.reference, reference), eq(bookings.phoneKey, key)))
        if (!row)
          return Response.json(
            { error: 'Không tìm thấy đơn. Hãy kiểm tra lại mã yêu cầu và số điện thoại.' },
            { status: 404 },
          )

        return Response.json({
          reference: row.reference,
          status: row.status,
          createdAt: row.createdAt.toISOString(),
          service: row.service,
          city: row.city,
          address: row.address,
          date: row.date,
          time: row.time,
          hours: row.hours,
          name: row.name,
          phone: row.phone,
          note: row.note,
          staffName: row.preferredStaff ? (staffBySlug(row.preferredStaff)?.name ?? '') : '',
          subtotal: row.subtotal,
          discountPercent: row.discountPercent,
          voucherCode: row.voucherCode,
          price: row.price,
        })
      },
    },
  },
})
