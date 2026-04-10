'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'

// ─── Schema ──────────────────────────────────────────────────────────────────

const contactSchema = z.object({
  name:    z.string().min(2, 'Name must be at least 2 characters').max(50),
  email:   z.string().email('Please enter a valid email address').max(100),
  phone:   z.string().min(7, 'Please enter a valid phone number').max(20),
  message: z.string().min(10, 'Message must be at least 10 characters').max(1000),
  captcha: z.number().min(1, 'Please solve the captcha'),
})

type ContactFormData = z.infer<typeof contactSchema>

// ─── Component ───────────────────────────────────────────────────────────────

const ContactForm = () => {
  const [captcha] = useState(() => {
    const num1 = Math.floor(Math.random() * 10) + 1
    const num2 = Math.floor(Math.random() * 10) + 1
    return { num1, num2, answer: num1 + num2 }
  })

  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [submitMessage, setSubmitMessage] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setError,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    // Validate captcha client-side first
    if (data.captcha !== captcha.answer) {
      setError('captcha', { message: 'Incorrect answer. Please try again.' })
      return
    }

    setSubmitStatus('idle')

    try {
      const res = await fetch('/api/contact', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(data),
      })

      const json = await res.json()

      if (res.ok && json.success) {
        setSubmitStatus('success')
        setSubmitMessage(json.message || "Thanks! We'll get back to you within 24 hours.")
        reset()
      } else {
        // Map server-side field errors back into react-hook-form
        if (json.errors) {
          Object.entries(json.errors as Record<string, string[]>).forEach(([field, messages]) => {
            setError(field as keyof ContactFormData, { message: messages[0] })
          })
        }
        setSubmitStatus('error')
        setSubmitMessage(json.message || 'Something went wrong. Please try again or call us at (905) 966-9619.')
      }
    } catch {
      setSubmitStatus('error')
      setSubmitMessage('Something went wrong. Please try again or call us directly at (905) 966-9619.')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

      {submitStatus === 'success' && (
        <Alert className="bg-green-500/10 border-green-500/20 text-green-400">
          <CheckCircle2 className="h-4 w-4" />
          <AlertDescription>{submitMessage}</AlertDescription>
        </Alert>
      )}

      {submitStatus === 'error' && (
        <Alert className="bg-red-500/10 border-red-500/20 text-red-400">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{submitMessage}</AlertDescription>
        </Alert>
      )}

      {/* Name */}
      <div className="space-y-2">
        <Label htmlFor="name" className="text-white">Full Name</Label>
        <Input
          id="name"
          type="text"
          placeholder="Enter your full name"
          className="bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-chrome"
          disabled={isSubmitting}
          {...register('name')}
        />
        {errors.name && <p className="text-red-400 text-sm">{errors.name.message}</p>}
      </div>

      <div className="flex gap-3.5">
        {/* Phone */}
        <div className="space-y-2 w-1/2">
          <Label htmlFor="phone" className="text-white">Phone Number</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="Enter your phone number"
            className="bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-chrome"
            disabled={isSubmitting}
            {...register('phone')}
          />
          {errors.phone && <p className="text-red-400 text-sm">{errors.phone.message}</p>}
        </div>

        {/* Email */}
        <div className="space-y-2 w-1/2">
          <Label htmlFor="email" className="text-white">Email Address</Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email address"
            className="bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-chrome"
            disabled={isSubmitting}
            {...register('email')}
          />
          {errors.email && <p className="text-red-400 text-sm">{errors.email.message}</p>}
        </div>
      </div>

      {/* Message */}
      <div className="space-y-2">
        <Label htmlFor="message" className="text-white">Message</Label>
        <Textarea
          id="message"
          placeholder="Tell us about your transportation needs..."
          className="bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-chrome min-h-[120px]"
          disabled={isSubmitting}
          {...register('message')}
        />
        {errors.message && <p className="text-red-400 text-sm">{errors.message.message}</p>}
      </div>

      {/* Captcha */}
      <Card className="bg-gray-800 border-gray-700 py-0">
        <CardContent className="p-4">
          <div className="space-y-2">
            <Label htmlFor="captcha" className="text-white">
              Security Check: What is {captcha.num1} + {captcha.num2}?
            </Label>
            <Input
              id="captcha"
              type="number"
              placeholder="Enter the result"
              className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-chrome"
              disabled={isSubmitting}
              {...register('captcha', { valueAsNumber: true })}
            />
            {errors.captcha && <p className="text-red-400 text-sm">{errors.captcha.message}</p>}
          </div>
        </CardContent>
      </Card>

      {/* Submit */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-auto bg-chrome text-black bg-gray-200 hover:bg-gray-300 cursor-pointer font-semibold py-3 text-lg transition-colors disabled:opacity-50"
      >
        {isSubmitting
          ? <><Loader2 className="h-4 w-4 mr-2 animate-spin inline" />Sending...</>
          : 'Send Message'}
      </Button>

    </form>
  )
}

export default ContactForm