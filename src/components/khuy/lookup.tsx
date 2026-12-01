import { useState } from 'react'
import { Gift, Search } from 'lucide-react'

import { SERVICES, formatVnd, packageFor, quote } from '@/lib/khuy'

type Order = {
  reference: string
  status: string
  createdAt: string
  service: string
  city: string
  address: string
  date: string
  time: string
  hours: number
  name: string
  phone: string
  note: string
  staffName: string
  subtotal: number
  discountPercent: number
  voucherCode: string | null
  price: number
}

const STATUS: Record<string, string> = {
  pending: 'Chờ xác nhận',
  confirmed: 'Đã xác nhận',
  completed: 'Đã hoàn thành',
  cancelled: 'Đã hủy',
}

export function LookupSection() {
  const [reference, setReference] = useState('')
  const [phone, setPhone] = useState('')
  const [order, setOrder] = useState<Order | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function search(e: React.FormEvent) {
    e.preventDefault()
    if (loading) return
    setLoading(true)
    setError('')
    setOrder(null)
    try {
      const qs = new URLSearchParams({ reference: reference.trim(), phone: phone.trim() })
      const res = await fetch(`/api/lookup?${qs}`)
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Không tra cứu được đơn.')
      setOrder(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không tra cứu được đơn.')
    } finally {
      setLoading(false)
    }
  }

  const q = order
    ? quote(
        {
          address: order.address,
          city: order.city,
          date: order.date,
          time: order.time,
          hours: order.hours,
          service: order.service,
        },
        0,
      )
    : null

  return (
    <section className="lookup-section container" id="tra-cuu" aria-labelledby="lookup-title">
      <span className="eyebrow">TRA CỨU ĐƠN</span>
      <h2 id="lookup-title">Xem lại đơn đặt lịch của bạn.</h2>
      <p className="lookup-lead">
        Nhập mã yêu cầu (dạng KC-XXXXXX) và số điện thoại đã dùng khi đặt lịch.
      </p>

      <form className="lookup-form" onSubmit={search}>
        <label className="field">
          <span>Mã yêu cầu</span>
          <input
            required
            maxLength={12}
            placeholder="KC-ABC123"
            autoCapitalize="characters"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
          />
        </label>
        <label className="field">
          <span>Số điện thoại</span>
          <input
            required
            type="tel"
            maxLength={20}
            autoComplete="tel"
            placeholder="0912 345 678"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </label>
        <button className="button primary" type="submit" disabled={loading}>
          <Search size={16} /> {loading ? 'Đang tìm…' : 'Tra cứu'}
        </button>
      </form>

      {error && (
        <p className="lookup-error" role="alert">
          {error}
        </p>
      )}

      {order && q && (
        <div className="order-summary lookup-result" aria-label="Thông tin đơn đặt lịch">
          <h3>
            Đơn {order.reference}
            <span className="order-status">{STATUS[order.status] ?? order.status}</span>
          </h3>
          <dl className="order-list">
            <div>
              <dt>Thời gian gửi</dt>
              <dd>
                {new Intl.DateTimeFormat('vi-VN', {
                  timeZone: 'Asia/Ho_Chi_Minh',
                  dateStyle: 'short',
                  timeStyle: 'short',
                }).format(new Date(order.createdAt))}
              </dd>
            </div>
            <div>
              <dt>Khách hàng</dt>
              <dd>{order.name}</dd>
            </div>
            <div>
              <dt>Số điện thoại</dt>
              <dd>{order.phone}</dd>
            </div>
            <div>
              <dt>Dịch vụ</dt>
              <dd>{SERVICES.find((s) => s.id === order.service)?.name ?? order.service}</dd>
            </div>
            <div>
              <dt>Lịch làm việc</dt>
              <dd>
                {order.date.split('-').reverse().join('/')} · {order.time}
              </dd>
            </div>
            <div>
              <dt>Thời lượng</dt>
              <dd>
                {order.hours} giờ · ≈ {packageFor(order.hours).area} m²
              </dd>
            </div>
            <div>
              <dt>Địa chỉ</dt>
              <dd>
                {order.address}, {order.city}
              </dd>
            </div>
            <div>
              <dt>Nhân viên mong muốn</dt>
              <dd>{order.staffName || 'Cleanzy sắp xếp'}</dd>
            </div>
            {order.note && (
              <div>
                <dt>Ghi chú</dt>
                <dd>{order.note}</dd>
              </div>
            )}
          </dl>
          <div className="order-price">
            <div>
              <span>Giá cơ bản ({order.hours} giờ)</span>
              <span>{formatVnd(q.base)}</span>
            </div>
            {q.serviceFee > 0 && (
              <div>
                <span>Vệ sinh kỹ</span>
                <span>+{formatVnd(q.serviceFee)}</span>
              </div>
            )}
            {q.weekend > 0 && (
              <div>
                <span>Phụ phí cuối tuần</span>
                <span>+{formatVnd(q.weekend)}</span>
              </div>
            )}
            {q.evening > 0 && (
              <div>
                <span>Phụ phí từ 17:00</span>
                <span>+{formatVnd(q.evening)}</span>
              </div>
            )}
            {order.discountPercent > 0 && (
              <div className="order-discount">
                <span>
                  <Gift size={13} /> {order.voucherCode} (-{order.discountPercent}%)
                </span>
                <span>-{formatVnd(order.subtotal - order.price)}</span>
              </div>
            )}
            <div className="order-total">
              <span>Tổng cộng</span>
              <strong>{formatVnd(order.price)}</strong>
            </div>
          </div>
          <p className="small-note">Chưa thanh toán. Cleanzy sẽ liên hệ để xác nhận lịch.</p>
        </div>
      )}
    </section>
  )
}
