import { useId, useState } from 'react'
import { create } from '../../services/api.js'
import { site } from '../../data/site.js'
import Button from '../ui/Button.jsx'
import { cn } from '../../lib/cn.js'

// The lead form — styled as a torn-off ticket: violet stub on the left, dashed
// perforation, hairline double border. Simplified to two fields (name & phone)
// and persists leads through POST /api/leads.
const initialValues = {
  name: '',
  phone: '',
}

const inputClass =
  'w-full rounded-xl border border-ink/15 bg-paper px-4 py-3.5 text-[16px] text-ink transition-colors placeholder:text-graphite/70 hover:border-ink/30 focus:border-primary focus:outline-none'

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Как к вам обращаться?'
  const digits = values.phone.replace(/\D/g, '')
  if (digits.length < 9) errors.phone = 'Укажите номер телефона: 9 цифр или больше'
  return errors
}

function Field({ id, label, error, required, hint, children, className }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-[12px] font-bold uppercase tracking-[0.1em] text-graphite">
        {label}
        {required ? <span className="ml-1 text-primary">*</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-[13px] font-semibold text-primary-deep">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[12px] text-graphite">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export default function LeadForm({
  id,
  title = 'Оставьте заявку',
  description = 'Оставьте имя и телефон — свяжемся онлайн, обсудим задачу и подготовим план по рекламе или сайту.',
  submitLabel = 'Отправить заявку',
  source = 'Сайт',
  className,
}) {
  const uid = useId()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [formError, setFormError] = useState('')

  const setField = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev))
    if (formError) setFormError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setStatus('idle')
      setFormError('Проверьте выделенные поля и отправьте ещё раз.')
      const first = Object.keys(nextErrors)[0]
      document.getElementById(`${uid}-${first}`)?.focus()
      return
    }

    setStatus('submitting')
    setFormError('')
    try {
      await create('leads', {
        name: values.name.trim(),
        phone: values.phone.trim(),
        source,
        status: 'new',
      })
      setStatus('success')
      setValues(initialValues)
      setErrors({})
    } catch {
      setStatus('error')
      setFormError(`Не удалось отправить заявку. Позвоните нам: ${site.phone}`)
    }
  }

  const fieldId = (name) => `${uid}-${name}`
  const describedBy = (name, hint) =>
    [errors[name] ? fieldId(`${name}-error`) : null, hint ? fieldId(`${name}-hint`) : null].filter(Boolean).join(' ') ||
    undefined

  return (
    <div
      id={id}
      className={cn(
        'relative overflow-hidden border border-ink bg-surface shadow-[0_18px_50px_-30px_rgba(11,10,15,0.35)]',
        className,
      )}
    >
      <div className="grid lg:grid-cols-[68px_1fr]">
        <div className="hidden items-start justify-center bg-primary py-8 lg:flex">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-paper [writing-mode:vertical-rl]">
            Заявка · {site.name}
          </span>
        </div>

        <div className="p-5 sm:p-7 lg:p-9">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">Бесплатная консультация</p>
              <h2 className="mt-2 font-display text-2xl font-bold leading-tight text-ink sm:text-[28px]">{title}</h2>
            </div>
            <span className="hidden border border-ink/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-graphite sm:inline-block">
              Онлайн · вся Беларусь
            </span>
          </div>

          {status === 'success' ? (
            <div role="status" aria-live="polite" className="mt-6 border-t border-dashed border-ink/25 pt-6">
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center bg-primary font-display text-lg font-extrabold text-paper"
                >
                  ✓
                </span>
                <div>
                  <p className="font-display text-lg font-bold text-ink">Заявка отправлена</p>
                  <p className="mt-1 text-[15px] text-graphite">
                    Спасибо! Мы получили ваш контакт и свяжемся с вами в ближайшее время. Если вопрос срочный — звоните:{' '}
                    <a href={site.phoneHref} className="font-semibold text-primary-deep hover:text-primary">
                      {site.phone}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-4 text-sm font-bold text-ink underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-primary"
                  >
                    Отправить ещё одну заявку
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-5">
              <p className="text-[15px] leading-relaxed text-graphite">{description}</p>

              <div className="mt-6 grid gap-4 border-t border-dashed border-ink/25 pt-6 sm:grid-cols-2">
                <Field id={fieldId('name')} label="Имя" required error={errors.name}>
                  <input
                    id={fieldId('name')}
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) => setField('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={describedBy('name')}
                    placeholder="Как к вам обращаться"
                    className={cn(inputClass, errors.name && 'border-primary-deep')}
                  />
                </Field>

                <Field
                  id={fieldId('phone')}
                  label="Номер телефона"
                  required
                  error={errors.phone}
                  hint="Звонок, Telegram или Viber"
                >
                  <input
                    id={fieldId('phone')}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(event) => setField('phone', event.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={describedBy('phone', true)}
                    placeholder="+375 44 556-56-66"
                    className={cn(inputClass, errors.phone && 'border-primary-deep')}
                  />
                </Field>
              </div>

              {formError ? (
                <p role="alert" className="mt-4 border-l-2 border-primary-deep pl-3 text-sm font-semibold text-primary-deep">
                  {formError}
                </p>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button type="submit" size="lg" arrow disabled={status === 'submitting'}>
                  {status === 'submitting' ? 'Отправляем…' : submitLabel}
                </Button>
                <p className="text-[12px] leading-relaxed text-graphite">
                  Отправляя форму, вы соглашаетесь на обратную связь.
                  <br />
                  Или позвоните:{' '}
                  <a href={site.phoneHref} className="font-semibold text-ink hover:text-primary">
                    {site.phone}
                  </a>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
