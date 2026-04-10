'use client'
import React, { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'
import {
  Calendar, Clock, MapPin, Users, User, Lock,
  Send, CheckCircle2, AlertCircle, Loader2, ArrowRightLeft, Plus, Trash2
} from 'lucide-react'
import { z } from 'zod'
import { Separator } from '../ui/separator'

const vehicles = [
  { id: 'escalade', name: 'Cadillac Escalade SUV', capacity: 7 },
  { id: 'towncar', name: 'Lincoln Stretched Towncar', capacity: 8 },
  { id: 'navigator', name: 'Lincoln Navigator Limo', capacity: 14 },
  { id: 'expedition', name: 'Ford Expedition Limo', capacity: 14 },
  { id: 'party-bus-small', name: 'Party Bus (12-14)', capacity: 14 },
  { id: 'sprinter', name: 'Sprinter Van', capacity: 14 },
  { id: 'hummer', name: 'Hummer H2 Limo', capacity: 20 },
  { id: 'party-bus-medium', name: 'Party Bus (20)', capacity: 20 },
  { id: 'party-bus-large', name: 'Party Bus (30)', capacity: 30 },
  { id: 'party-bus-extra', name: 'Party Bus (45-50)', capacity: 50 },
]

const serviceTypes = [
  'Wedding', 'Bachelor Party', 'Corporate', 'Concert',
  'Wine Tour', 'Birthday', 'Graduation', 'Homecoming',
  'Sporting Event', 'Airport Transfer', 'Other'
]

const serviceInclusions: Partial<Record<string, string[]>> = {
  'Wine Tour': [
    'Water',
    'Ice',
    'Champagne glass',
    'Napkin',
  ],
  Wedding: [
    'Water',
    'Ice',
    'Champagne bottle',
    'Champagne glass',
    'Napkin',
    'Red carpet',
    'Just married sign',
  ],
}

const waypointSchema = z.object({
  id: z.string(),
  value: z.string().min(5, 'Please enter a valid address').max(200),
})

const bookNowSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50).regex(/^[a-zA-Z\s'-]+$/, 'Name can only contain letters, spaces, hyphens and apostrophes'),
  email: z.string().email('Please enter a valid email address').min(5).max(100),
  phone: z.string().min(10, 'Phone number must be at least 10 digits').max(15).regex(/^[\d\s\-+()]+$/, 'Please enter a valid phone number'),
  vehicle: z.string().min(1, 'Please select a vehicle'),
  transferType: z.enum(['one-way', 'round-trip']),
  pickupDate: z.string().min(1, 'Please select a pickup date'),
  pickupTime: z.string().min(1, 'Please select a pickup time'),
  pickupLocation: z.string().min(5, 'Please enter a valid pickup address').max(200),
  dropoffLocation: z.string().min(5, 'Please enter a valid dropoff address').max(200),
  pickupWaypoints: z.array(waypointSchema).max(10, 'You can add up to 10 pickup waypoints only'),
  dropoffWaypoints: z.array(waypointSchema).max(10, 'You can add up to 10 dropoff waypoints only'),
  passengers: z.string().min(1, 'Please enter number of passengers').refine(val => {
    const n = parseInt(val); return !isNaN(n) && n > 0 && n <= 50
  }, 'Passengers must be between 1 and 50'),
  serviceType: z.string().min(1, 'Please select a service type'),
  notes: z.string().max(500).optional(),
  returnDate: z.string().optional(),
  returnTime: z.string().optional(),
  serviceHours: z.string().optional(),
  returnPickupLocation: z.string().optional(),
  returnDropoffLocation: z.string().optional(),
  returnPickupWaypoints: z.array(waypointSchema).max(10, 'You can add up to 10 return pickup waypoints only'),
  returnDropoffWaypoints: z.array(waypointSchema).max(10, 'You can add up to 10 return dropoff waypoints only'),
  captcha: z.number().min(1, 'Please solve the captcha').max(20),
}).refine((data) => {
  if (data.transferType === 'round-trip') {
    return !!data.returnDate && !!data.returnTime && !!data.serviceHours &&
           !!data.returnPickupLocation && !!data.returnDropoffLocation
  }
  return true
}, { message: 'Please fill in all return trip fields', path: ['transferType'] })

type BookNowFormData = z.infer<typeof bookNowSchema>
type Waypoint = z.infer<typeof waypointSchema>

interface FormErrors {
  name?: string[]; email?: string[]; phone?: string[]; vehicle?: string[]
  transferType?: string[]; pickupDate?: string[]; pickupTime?: string[]
  pickupLocation?: string[]; dropoffLocation?: string[]; pickupWaypoints?: string[]; dropoffWaypoints?: string[]; passengers?: string[]
  serviceType?: string[]; notes?: string[]; returnDate?: string[]
  returnTime?: string[]; serviceHours?: string[]; returnPickupLocation?: string[]
  returnDropoffLocation?: string[]; returnPickupWaypoints?: string[]; returnDropoffWaypoints?: string[]; captcha?: string[]
}

type WaypointErrors = Array<{ value?: string[] }>

// RouteDetails now includes distanceKm so we can pass the real value to the API
type RouteDetails = {
  distanceText: string
  durationText: string
  waypointCount: number
  distanceKm: number
}

type RoutePreviewArgs = {
  mapElement: HTMLDivElement | null
  mapRef: React.MutableRefObject<google.maps.Map | null>
  rendererRef: React.MutableRefObject<google.maps.DirectionsRenderer | null>
  origin: string
  destination: string
  waypoints: string[]
  setError: React.Dispatch<React.SetStateAction<string>>
  setDetails: React.Dispatch<React.SetStateAction<RouteDetails | null>>
}

const createWaypoint = (): Waypoint => ({
  id: crypto.randomUUID(),
  value: '',
})

const INITIAL_FORM: BookNowFormData = {
  name: '', email: '', phone: '', vehicle: '', transferType: 'one-way',
  pickupDate: '', pickupTime: '', pickupLocation: '', dropoffLocation: '', pickupWaypoints: [], dropoffWaypoints: [],
  passengers: '', serviceType: '', notes: '', returnDate: '', returnTime: '',
  serviceHours: '', returnPickupLocation: '', returnDropoffLocation: '', returnPickupWaypoints: [], returnDropoffWaypoints: [], captcha: 0
}

const BookingForm = () => {
  const [formData, setFormData] = useState<BookNowFormData>(INITIAL_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [pickupWaypointErrors, setPickupWaypointErrors] = useState<WaypointErrors>([])
  const [dropoffWaypointErrors, setDropoffWaypointErrors] = useState<WaypointErrors>([])
  const [returnPickupWaypointErrors, setReturnPickupWaypointErrors] = useState<WaypointErrors>([])
  const [returnDropoffWaypointErrors, setReturnDropoffWaypointErrors] = useState<WaypointErrors>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [submitMessage, setSubmitMessage] = useState('')
  const [routeError, setRouteError] = useState('')
  const [returnRouteError, setReturnRouteError] = useState('')
  const [routeDetails, setRouteDetails] = useState<RouteDetails | null>(null)
  const [returnRouteDetails, setReturnRouteDetails] = useState<RouteDetails | null>(null)

  const [num1, setNum1] = useState(0)
  const [num2, setNum2] = useState(0)
  const selectedServiceInclusions = serviceInclusions[formData.serviceType] ?? []

  const pickupMainInputRef = useRef<HTMLInputElement>(null)
  const dropoffMainInputRef = useRef<HTMLInputElement>(null)
  const pickupWaypointRefs = useRef<Array<HTMLInputElement | null>>([])
  const dropoffWaypointRefs = useRef<Array<HTMLInputElement | null>>([])
  const returnPickupMainInputRef = useRef<HTMLInputElement>(null)
  const returnDropoffMainInputRef = useRef<HTMLInputElement>(null)
  const returnPickupWaypointRefs = useRef<Array<HTMLInputElement | null>>([])
  const returnDropoffWaypointRefs = useRef<Array<HTMLInputElement | null>>([])
  const initializedAutocompleteKeys = useRef(new Set<string>())
  const routeMapRef = useRef<HTMLDivElement>(null)
  const routeMapInstanceRef = useRef<google.maps.Map | null>(null)
  const routeRendererRef = useRef<google.maps.DirectionsRenderer | null>(null)
  const returnRouteMapRef = useRef<HTMLDivElement>(null)
  const returnRouteMapInstanceRef = useRef<google.maps.Map | null>(null)
  const returnRouteRendererRef = useRef<google.maps.DirectionsRenderer | null>(null)
  const submitLockRef = useRef(false)

  const createMapInstance = (
    mapElement: HTMLDivElement | null,
    mapRef: React.MutableRefObject<google.maps.Map | null>
  ) => {
    if (!mapElement || mapRef.current || typeof window === 'undefined' || !window.google) return

    mapRef.current = new window.google.maps.Map(mapElement, {
      center: { lat: 43.6532, lng: -79.3832 },
      zoom: 10,
      styles: [
        { elementType: 'geometry', stylers: [{ color: '#1f1b18' }] },
        { elementType: 'labels.text.fill', stylers: [{ color: '#d1bfa5' }] },
        { elementType: 'labels.text.stroke', stylers: [{ color: '#1f1b18' }] },
        { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#5c4c3c' }] },
        { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0f1720' }] },
      ],
      disableDefaultUI: true,
      zoomControl: true,
      gestureHandling: 'cooperative',
    })

    window.google.maps.event.trigger(mapRef.current, 'resize')
  }

  const setRouteMapElement = (element: HTMLDivElement | null) => {
    routeMapRef.current = element
    createMapInstance(element, routeMapInstanceRef)
  }

  const setReturnRouteMapElement = (element: HTMLDivElement | null) => {
    returnRouteMapRef.current = element
    createMapInstance(element, returnRouteMapInstanceRef)
  }

  useEffect(() => {
    if (typeof window !== 'undefined' && window.google) initAutocomplete()
  }, [formData.transferType, formData.pickupWaypoints.length, formData.dropoffWaypoints.length, formData.returnPickupWaypoints.length, formData.returnDropoffWaypoints.length]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (typeof window === 'undefined' || !window.google) return
    createMapInstance(routeMapRef.current, routeMapInstanceRef)
    if (formData.transferType === 'round-trip') {
      createMapInstance(returnRouteMapRef.current, returnRouteMapInstanceRef)
    }
  }, [formData.transferType])

  useEffect(() => {
    if (typeof window === 'undefined' || !window.google) return
    const timeoutId = window.setTimeout(() => {
      updateRoutePreview({
        mapElement: routeMapRef.current,
        mapRef: routeMapInstanceRef,
        rendererRef: routeRendererRef,
        origin: formData.pickupLocation,
        destination: formData.dropoffLocation,
        waypoints: [
          ...formData.pickupWaypoints.map((waypoint) => waypoint.value),
          ...formData.dropoffWaypoints.map((waypoint) => waypoint.value),
        ],
        setError: setRouteError,
        setDetails: setRouteDetails,
      })
    }, 450)

    return () => window.clearTimeout(timeoutId)
  }, [formData.pickupLocation, formData.dropoffLocation, formData.pickupWaypoints, formData.dropoffWaypoints]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (typeof window === 'undefined' || !window.google || formData.transferType !== 'round-trip') return
    const timeoutId = window.setTimeout(() => {
      updateRoutePreview({
        mapElement: returnRouteMapRef.current,
        mapRef: returnRouteMapInstanceRef,
        rendererRef: returnRouteRendererRef,
        origin: formData.returnPickupLocation ?? '',
        destination: formData.returnDropoffLocation ?? '',
        waypoints: [
          ...formData.returnPickupWaypoints.map((waypoint) => waypoint.value),
          ...formData.returnDropoffWaypoints.map((waypoint) => waypoint.value),
        ],
        setError: setReturnRouteError,
        setDetails: setReturnRouteDetails,
      })
    }, 450)

    return () => window.clearTimeout(timeoutId)
  }, [formData.transferType, formData.returnPickupLocation, formData.returnDropoffLocation, formData.returnPickupWaypoints, formData.returnDropoffWaypoints]) // eslint-disable-line react-hooks/exhaustive-deps

  const initAutocomplete = () => {
    if (!window.google) return

    const attachWaypointAC = (
      input: HTMLInputElement | null,
      waypointId: string,
      index: number,
      type: 'pickupWaypoints' | 'dropoffWaypoints' | 'returnPickupWaypoints' | 'returnDropoffWaypoints'
    ) => {
      const autocompleteKey = `${type}-${waypointId}`
      if (!input || initializedAutocompleteKeys.current.has(autocompleteKey)) return

      const ac = new window.google.maps.places.Autocomplete(input)
      initializedAutocompleteKeys.current.add(autocompleteKey)

      ac.addListener('place_changed', () => {
        const place = ac.getPlace()
        if (!place.formatted_address) return

        setFormData(prev => ({
          ...prev,
          [type]: prev[type].map((waypoint) =>
            waypoint.id === waypointId ? { ...waypoint, value: place.formatted_address || '' } : waypoint
          ),
        }))

        const setWaypointErrors = type === 'pickupWaypoints'
          ? setPickupWaypointErrors
          : type === 'dropoffWaypoints'
            ? setDropoffWaypointErrors
            : type === 'returnPickupWaypoints'
              ? setReturnPickupWaypointErrors
              : setReturnDropoffWaypointErrors
        setWaypointErrors(prev => {
          const next = [...prev]
          next[index] = { ...next[index], value: undefined }
          return next
        })
      })
    }

    attachAC(pickupMainInputRef, 'pickupLocation')
    attachAC(dropoffMainInputRef, 'dropoffLocation')
    attachAC(returnPickupMainInputRef, 'returnPickupLocation')
    attachAC(returnDropoffMainInputRef, 'returnDropoffLocation')

    formData.pickupWaypoints.forEach((waypoint, index) => {
      attachWaypointAC(pickupWaypointRefs.current[index], waypoint.id, index, 'pickupWaypoints')
    })

    formData.dropoffWaypoints.forEach((waypoint, index) => {
      attachWaypointAC(dropoffWaypointRefs.current[index], waypoint.id, index, 'dropoffWaypoints')
    })

    formData.returnPickupWaypoints.forEach((waypoint, index) => {
      attachWaypointAC(returnPickupWaypointRefs.current[index], waypoint.id, index, 'returnPickupWaypoints')
    })

    formData.returnDropoffWaypoints.forEach((waypoint, index) => {
      attachWaypointAC(returnDropoffWaypointRefs.current[index], waypoint.id, index, 'returnDropoffWaypoints')
    })
  }

  const attachAC = (ref: React.RefObject<HTMLInputElement | null>, field: string) => {
    if (!ref.current) return

    const ac = new window.google.maps.places.Autocomplete(ref.current)

    ac.addListener('place_changed', () => {
      const place = ac.getPlace()

      if (place.formatted_address) {
        setFormData(prev => ({
          ...prev,
          [field]: place.formatted_address || ''
        }))
      }
    })
  }

  const updateRoutePreview = async ({
    mapElement,
    mapRef,
    rendererRef,
    origin,
    destination,
    waypoints,
    setError,
    setDetails,
  }: RoutePreviewArgs) => {
    if (!mapElement) return

    createMapInstance(mapElement, mapRef)

    if (!rendererRef.current) {
      rendererRef.current = new window.google.maps.DirectionsRenderer({
        map: mapRef.current,
        suppressMarkers: false,
        preserveViewport: false,
        polylineOptions: {
          strokeColor: '#facc15',
          strokeWeight: 6,
        },
      })
    }

    const normalizedOrigin = origin.trim()
    const normalizedDestination = destination.trim()
    const normalizedWaypoints = waypoints
      .map((waypoint) => waypoint.trim())
      .filter((waypoint) => waypoint.length >= 5)
      .filter((waypoint, index, list) => list.indexOf(waypoint) === index)

    const looksResolvable = (value: string) => value.length >= 5 && (value.includes(',') || value.split(' ').length >= 2)

    if (!looksResolvable(normalizedOrigin) || !looksResolvable(normalizedDestination)) {
      rendererRef.current.set('directions', null)
      setError('')
      setDetails(null)
      return
    }

    const directionsService = new window.google.maps.DirectionsService()

    try {
      const result = await directionsService.route({
        origin: normalizedOrigin,
        destination: normalizedDestination,
        travelMode: window.google.maps.TravelMode.DRIVING,
        optimizeWaypoints: false,
        waypoints: normalizedWaypoints.map((waypoint) => ({
            location: waypoint,
            stopover: true,
          })),
      })

      rendererRef.current.setDirections(result)
      setError('')
      const legs = result.routes[0]?.legs ?? []
      const totalDistanceMeters = legs.reduce((sum, leg) => sum + (leg.distance?.value ?? 0), 0)
      const totalDurationSeconds = legs.reduce((sum, leg) => sum + (leg.duration?.value ?? 0), 0)
      const distanceKm = totalDistanceMeters / 1000
      const distanceText = totalDistanceMeters >= 1000
        ? `${distanceKm.toFixed(1)} km`
        : `${totalDistanceMeters} m`
      const totalMinutes = Math.round(totalDurationSeconds / 60)
      const hours = Math.floor(totalMinutes / 60)
      const minutes = totalMinutes % 60
      const durationText = hours > 0 ? `${hours} hr ${minutes} min` : `${minutes} min`
      setDetails({
        distanceText,
        durationText,
        waypointCount: normalizedWaypoints.length,
        distanceKm, // real numeric value passed through to the API
      })
    } catch (error) {
      rendererRef.current.set('directions', null)
      const message = error instanceof Error ? error.message : ''
      const isNotFound = message.includes('NOT_FOUND')
      setError(isNotFound
        ? 'We could not find one of these locations yet. Please select a full address from the suggestions.'
        : 'We could not draw this route yet. Please check the addresses.')
      setDetails(null)
    }
  }

  useEffect(() => { generateNewCaptcha() }, [])

  const generateNewCaptcha = () => {
    const n1 = Math.floor(Math.random() * 10) + 1
    const n2 = Math.floor(Math.random() * 10) + 1
    setNum1(n1); setNum2(n2)
    setFormData(prev => ({ ...prev, captcha: 0 }))
  }

  const clearReturnTripState = () => {
    setReturnPickupWaypointErrors([])
    setReturnDropoffWaypointErrors([])
    setReturnRouteDetails(null)
    setReturnRouteError('')
    returnPickupWaypointRefs.current = []
    returnDropoffWaypointRefs.current = []
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: name === 'captcha' ? parseInt(value) || 0 : value }))
    if (errors[name as keyof FormErrors]) setErrors(prev => ({ ...prev, [name]: undefined }))
    if (submitStatus !== 'idle') setSubmitStatus('idle')
  }

  const handleWaypointChange = (
    type: 'pickupWaypoints' | 'dropoffWaypoints' | 'returnPickupWaypoints' | 'returnDropoffWaypoints',
    index: number,
    value: string
  ) => {
    setFormData(prev => ({
      ...prev,
      [type]: prev[type].map((waypoint, waypointIndex) =>
        waypointIndex === index ? { ...waypoint, value } : waypoint
      ),
    }))

    const setWaypointErrors = type === 'pickupWaypoints'
      ? setPickupWaypointErrors
      : type === 'dropoffWaypoints'
        ? setDropoffWaypointErrors
        : type === 'returnPickupWaypoints'
          ? setReturnPickupWaypointErrors
          : setReturnDropoffWaypointErrors
    setWaypointErrors(prev => {
      const next = [...prev]
      next[index] = { ...next[index], value: undefined }
      return next
    })

    if (errors[type]) setErrors(prev => ({ ...prev, [type]: undefined }))
    if (submitStatus !== 'idle') setSubmitStatus('idle')
  }

  const addWaypoint = (type: 'pickupWaypoints' | 'dropoffWaypoints' | 'returnPickupWaypoints' | 'returnDropoffWaypoints') => {
    setFormData(prev => {
      if (prev[type].length >= 10) return prev
      return { ...prev, [type]: [...prev[type], createWaypoint()] }
    })

    if (type === 'pickupWaypoints') {
      setPickupWaypointErrors(prev => [...prev, {}])
      return
    }

    if (type === 'dropoffWaypoints') {
      setDropoffWaypointErrors(prev => [...prev, {}])
      return
    }

    if (type === 'returnPickupWaypoints') {
      setReturnPickupWaypointErrors(prev => [...prev, {}])
      return
    }

    setReturnDropoffWaypointErrors(prev => [...prev, {}])
  }

  const removeWaypoint = (type: 'pickupWaypoints' | 'dropoffWaypoints' | 'returnPickupWaypoints' | 'returnDropoffWaypoints', index: number) => {
    const removedWaypoint = formData[type][index]

    setFormData(prev => ({
      ...prev,
      [type]: prev[type].filter((_, waypointIndex) => waypointIndex !== index),
    }))

    if (type === 'pickupWaypoints') {
      setPickupWaypointErrors(prev => prev.filter((_, waypointIndex) => waypointIndex !== index))
      pickupWaypointRefs.current = pickupWaypointRefs.current.filter((_, waypointIndex) => waypointIndex !== index)
    } else if (type === 'dropoffWaypoints') {
      setDropoffWaypointErrors(prev => prev.filter((_, waypointIndex) => waypointIndex !== index))
      dropoffWaypointRefs.current = dropoffWaypointRefs.current.filter((_, waypointIndex) => waypointIndex !== index)
    } else if (type === 'returnPickupWaypoints') {
      setReturnPickupWaypointErrors(prev => prev.filter((_, waypointIndex) => waypointIndex !== index))
      returnPickupWaypointRefs.current = returnPickupWaypointRefs.current.filter((_, waypointIndex) => waypointIndex !== index)
    } else {
      setReturnDropoffWaypointErrors(prev => prev.filter((_, waypointIndex) => waypointIndex !== index))
      returnDropoffWaypointRefs.current = returnDropoffWaypointRefs.current.filter((_, waypointIndex) => waypointIndex !== index)
    }

    initializedAutocompleteKeys.current.delete(`${type}-${removedWaypoint.id}`)
    if (submitStatus !== 'idle') setSubmitStatus('idle')
  }

  const handleSelectChange = (name: string, value: string) => {
    if (name === 'transferType') {
      setFormData(prev => ({
        ...prev,
        transferType: value as BookNowFormData['transferType'],
        ...(value === 'one-way' ? {
          returnDate: '',
          returnTime: '',
          serviceHours: '',
          returnPickupLocation: '',
          returnDropoffLocation: '',
          returnPickupWaypoints: [],
          returnDropoffWaypoints: [],
        } : {}),
      }))
      if (value === 'one-way') {
        clearReturnTripState()
        setErrors(prev => ({
          ...prev,
          transferType: undefined,
          returnDate: undefined,
          returnTime: undefined,
          serviceHours: undefined,
          returnPickupLocation: undefined,
          returnDropoffLocation: undefined,
          returnPickupWaypoints: undefined,
          returnDropoffWaypoints: undefined,
        }))
      } else if (errors.transferType) {
        setErrors(prev => ({ ...prev, transferType: undefined }))
      }
      if (submitStatus !== 'idle') setSubmitStatus('idle')
      return
    }

    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormErrors]) setErrors(prev => ({ ...prev, [name]: undefined }))
  }

  const validateForm = (): boolean => {
    try {
      bookNowSchema.parse(formData)
      setErrors({})
      setPickupWaypointErrors([])
      setDropoffWaypointErrors([])
      setReturnPickupWaypointErrors([])
      setReturnDropoffWaypointErrors([])
      return true
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: FormErrors = {}
        const newPickupWaypointErrors: WaypointErrors = []
        const newDropoffWaypointErrors: WaypointErrors = []
        const newReturnPickupWaypointErrors: WaypointErrors = []
        const newReturnDropoffWaypointErrors: WaypointErrors = []
        error.issues.forEach((err) => {
          if (err.path[0] === 'pickupWaypoints' && typeof err.path[1] === 'number') {
            const index = err.path[1]
            newPickupWaypointErrors[index] = {
              ...newPickupWaypointErrors[index],
              value: [...(newPickupWaypointErrors[index]?.value ?? []), err.message],
            }
            return
          }

          if (err.path[0] === 'dropoffWaypoints' && typeof err.path[1] === 'number') {
            const index = err.path[1]
            newDropoffWaypointErrors[index] = {
              ...newDropoffWaypointErrors[index],
              value: [...(newDropoffWaypointErrors[index]?.value ?? []), err.message],
            }
            return
          }

          if (err.path[0] === 'returnPickupWaypoints' && typeof err.path[1] === 'number') {
            const index = err.path[1]
            newReturnPickupWaypointErrors[index] = {
              ...newReturnPickupWaypointErrors[index],
              value: [...(newReturnPickupWaypointErrors[index]?.value ?? []), err.message],
            }
            return
          }

          if (err.path[0] === 'returnDropoffWaypoints' && typeof err.path[1] === 'number') {
            const index = err.path[1]
            newReturnDropoffWaypointErrors[index] = {
              ...newReturnDropoffWaypointErrors[index],
              value: [...(newReturnDropoffWaypointErrors[index]?.value ?? []), err.message],
            }
            return
          }

          const path = err.path[0] as keyof FormErrors
          if (!newErrors[path]) newErrors[path] = [err.message]
          else newErrors[path]?.push(err.message)
        })
        setErrors(newErrors)
        setPickupWaypointErrors(newPickupWaypointErrors)
        setDropoffWaypointErrors(newDropoffWaypointErrors)
        setReturnPickupWaypointErrors(newReturnPickupWaypointErrors)
        setReturnDropoffWaypointErrors(newReturnDropoffWaypointErrors)
      }
      return false
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting || submitLockRef.current) return

    if (formData.captcha !== num1 + num2) {
      setErrors(prev => ({ ...prev, captcha: ['Incorrect answer. Please try again.'] }))
      generateNewCaptcha()
      return
    }

    if (!validateForm()) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    console.log('Submitting form...')
    submitLockRef.current = true
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          // Pass the real calculated distance (km) from the route preview.
          // If the user didn't enter valid addresses, routeDetails will be null and
          // the backend will fall back to 1km — better than a hardcoded 10.
          distance: routeDetails?.distanceKm ?? undefined,
        }),
      })

      const data = await res.json()

      if (res.ok && data.success) {
        setSubmitStatus('success')
        setSubmitMessage(data.message || "Your booking request has been submitted! We'll contact you within 24 hours.")
        setFormData(INITIAL_FORM)
        setErrors({})
        setPickupWaypointErrors([])
        setDropoffWaypointErrors([])
        setRouteDetails(null)
        setRouteError('')
        clearReturnTripState()
        setReturnRouteDetails(null)
        generateNewCaptcha()
      } else {
        if (data.errors) setErrors(data.errors)
        setSubmitStatus('error')
        setSubmitMessage(data.message || 'Something went wrong. Please try again or call us at (905) 966-9619.')
      }
    } catch {
      setSubmitStatus('error')
      setSubmitMessage('Something went wrong. Please try again or call us directly at (905) 966-9619.')
    } finally {
      submitLockRef.current = false
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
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

      {/* Personal Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white flex items-center">
          <User className="h-5 w-5 text-yellow-400 mr-2" />Personal Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-white">Full Name <span className="text-yellow-400">*</span></Label>
            <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" disabled={isSubmitting}
              className={`bg-white/5 border-yellow-400/20 text-white placeholder:text-gray-600 focus:border-yellow-400 ${errors.name ? 'border-red-500' : ''}`} />
            {errors.name && <p className="text-red-400 text-xs">{errors.name[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-white">Email Address <span className="text-yellow-400">*</span></Label>
            <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" disabled={isSubmitting}
              className={`bg-white/5 border-yellow-400/20 text-white placeholder:text-gray-600 focus:border-yellow-400 ${errors.email ? 'border-red-500' : ''}`} />
            {errors.email && <p className="text-red-400 text-xs">{errors.email[0]}</p>}
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="phone" className="text-white">Phone Number <span className="text-yellow-400">*</span></Label>
            <Input id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="(905) 555-0123" disabled={isSubmitting}
              className={`bg-white/5 border-yellow-400/20 text-white placeholder:text-gray-600 focus:border-yellow-400 ${errors.phone ? 'border-red-500' : ''}`} />
            {errors.phone && <p className="text-red-400 text-xs">{errors.phone[0]}</p>}
          </div>
        </div>
      </div>

      <Separator className="bg-yellow-400/20" />

      {/* Vehicle Selection */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white flex items-center">
          <ArrowRightLeft className="h-5 w-5 text-yellow-400 mr-2" />Vehicle Selection
        </h3>
        <div className="space-y-2">
          <Label className="text-white">Select Vehicle <span className="text-yellow-400">*</span></Label>
          <Select value={formData.vehicle} onValueChange={(v) => handleSelectChange('vehicle', v)} disabled={isSubmitting}>
            <SelectTrigger className={`bg-white/5 border-yellow-400/20 text-white ${errors.vehicle ? 'border-red-500' : ''}`}>
              <SelectValue placeholder="Choose a vehicle" />
            </SelectTrigger>
            <SelectContent className="bg-black border-yellow-400/20">
              {vehicles.map(v => (
                <SelectItem key={v.id} value={v.id} className="text-white hover:bg-yellow-400 hover:text-black focus:bg-yellow-400 focus:text-black">
                  {v.name} ({v.capacity} passengers)
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.vehicle && <p className="text-red-400 text-xs">{errors.vehicle[0]}</p>}
        </div>
      </div>

      <Separator className="bg-yellow-400/20" />

      {/* Trip Details */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white flex items-center">
          <Calendar className="h-5 w-5 text-yellow-400 mr-2" />Trip Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="pickupDate" className="text-white">Pickup Date <span className="text-yellow-400">*</span></Label>
            <Input id="pickupDate" name="pickupDate" type="date" value={formData.pickupDate} onChange={handleChange}
              min={new Date().toISOString().split('T')[0]} disabled={isSubmitting}
              className={`bg-white/5 border-yellow-400/20 text-white [color-scheme:dark] ${errors.pickupDate ? 'border-red-500' : ''}`} />
            {errors.pickupDate && <p className="text-red-400 text-xs">{errors.pickupDate[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="pickupTime" className="text-white">Pickup Time <span className="text-yellow-400">*</span></Label>
            <Input id="pickupTime" name="pickupTime" type="time" value={formData.pickupTime} onChange={handleChange} disabled={isSubmitting}
              className={`bg-white/5 border-yellow-400/20 text-white [color-scheme:dark] ${errors.pickupTime ? 'border-red-500' : ''}`} />
            {errors.pickupTime && <p className="text-red-400 text-xs">{errors.pickupTime[0]}</p>}
          </div>
          <div className="space-y-4 md:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="pickupLocation" className="text-white">Pickup Location <span className="text-yellow-400">*</span></Label>
                <div className="relative">
                  <Input
                    ref={pickupMainInputRef}
                    id="pickupLocation"
                    name="pickupLocation"
                    value={formData.pickupLocation}
                    onChange={handleChange}
                    placeholder="Enter pickup address"
                    disabled={isSubmitting}
                    className={`pr-16 bg-white/5 border-yellow-400/20 text-white placeholder:text-gray-600 focus:border-yellow-400 ${errors.pickupLocation ? 'border-red-500' : ''}`}
                  />
                  <Button
                    type="button"
                    size="icon"
                    onClick={() => addWaypoint('pickupWaypoints')}
                    disabled={isSubmitting || formData.pickupWaypoints.length >= 10}
                    className="absolute right-2 top-1/2 h-9 w-9 -translate-y-1/2 bg-yellow-400 text-black hover:bg-yellow-500 disabled:opacity-50"
                    aria-label="Add pickup waypoint"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                {errors.pickupLocation && <p className="text-red-400 text-xs">{errors.pickupLocation[0]}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="dropoffLocation" className="text-white">Dropoff Location <span className="text-yellow-400">*</span></Label>
                <div className="relative">
                  <Input
                    ref={dropoffMainInputRef}
                    id="dropoffLocation"
                    name="dropoffLocation"
                    value={formData.dropoffLocation}
                    onChange={handleChange}
                    placeholder="Enter dropoff address"
                    disabled={isSubmitting}
                    className={`pr-16 bg-white/5 border-yellow-400/20 text-white placeholder:text-gray-600 focus:border-yellow-400 ${errors.dropoffLocation ? 'border-red-500' : ''}`}
                  />
                  <Button
                    type="button"
                    size="icon"
                    onClick={() => addWaypoint('dropoffWaypoints')}
                    disabled={isSubmitting || formData.dropoffWaypoints.length >= 10}
                    className="absolute right-2 top-1/2 h-9 w-9 -translate-y-1/2 bg-yellow-400 text-black hover:bg-yellow-500 disabled:opacity-50"
                    aria-label="Add dropoff waypoint"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                {errors.dropoffLocation && <p className="text-red-400 text-xs">{errors.dropoffLocation[0]}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-4">
                {errors.pickupWaypoints && <p className="text-red-400 text-xs">{errors.pickupWaypoints[0]}</p>}
                {formData.pickupWaypoints.length >= 10 && (
                  <p className="text-yellow-400 text-xs">You can add up to 10 pickup waypoint fields.</p>
                )}
                {formData.pickupWaypoints.map((waypoint, index) => (
                  <div key={waypoint.id} className="space-y-2">
                    <Label htmlFor={`pickup-waypoint-${index}`} className="text-white">Waypoint</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-yellow-400" />
                      <Input
                        ref={(el) => { pickupWaypointRefs.current[index] = el }}
                        id={`pickup-waypoint-${index}`}
                        value={waypoint.value}
                        onChange={(e) => handleWaypointChange('pickupWaypoints', index, e.target.value)}
                        placeholder="Enter pickup address"
                        disabled={isSubmitting}
                        className={`pl-10 pr-16 bg-white/5 border-yellow-400/20 text-white placeholder:text-gray-600 focus:border-yellow-400 ${pickupWaypointErrors[index]?.value ? 'border-red-500' : ''}`}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeWaypoint('pickupWaypoints', index)}
                        disabled={isSubmitting}
                        className="absolute right-2 top-1/2 h-9 w-9 -translate-y-1/2 text-yellow-400 hover:bg-yellow-400/10 hover:text-yellow-300"
                        aria-label={`Remove pickup waypoint ${index + 1}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    {pickupWaypointErrors[index]?.value && <p className="text-red-400 text-xs">{pickupWaypointErrors[index].value?.[0]}</p>}
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                {errors.dropoffWaypoints && <p className="text-red-400 text-xs">{errors.dropoffWaypoints[0]}</p>}
                {formData.dropoffWaypoints.length >= 10 && (
                  <p className="text-yellow-400 text-xs">You can add up to 10 dropoff waypoint fields.</p>
                )}
                {formData.dropoffWaypoints.map((waypoint, index) => (
                  <div key={waypoint.id} className="space-y-2">
                    <Label htmlFor={`dropoff-waypoint-${index}`} className="text-white">Waypoint</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-yellow-400" />
                      <Input
                        ref={(el) => { dropoffWaypointRefs.current[index] = el }}
                        id={`dropoff-waypoint-${index}`}
                        value={waypoint.value}
                        onChange={(e) => handleWaypointChange('dropoffWaypoints', index, e.target.value)}
                        placeholder="Enter dropoff address"
                        disabled={isSubmitting}
                        className={`pl-10 pr-16 bg-white/5 border-yellow-400/20 text-white placeholder:text-gray-600 focus:border-yellow-400 ${dropoffWaypointErrors[index]?.value ? 'border-red-500' : ''}`}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeWaypoint('dropoffWaypoints', index)}
                        disabled={isSubmitting}
                        className="absolute right-2 top-1/2 h-9 w-9 -translate-y-1/2 text-yellow-400 hover:bg-yellow-400/10 hover:text-yellow-300"
                        aria-label={`Remove dropoff waypoint ${index + 1}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    {dropoffWaypointErrors[index]?.value && <p className="text-red-400 text-xs">{dropoffWaypointErrors[index].value?.[0]}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-yellow-400/20" />

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white flex items-center">
          <MapPin className="h-5 w-5 text-yellow-400 mr-2" />Route Preview
        </h3>

        <div className="space-y-2">
          <p className="text-sm text-gray-400">The map will update after you enter a valid pickup and dropoff address.</p>
          {routeDetails && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-yellow-400/20 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-gray-500">Distance</p>
                <p className="mt-2 text-lg font-semibold text-white">{routeDetails.distanceText}</p>
              </div>
              <div className="rounded-xl border border-yellow-400/20 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-gray-500">Est. Duration</p>
                <p className="mt-2 text-lg font-semibold text-white">{routeDetails.durationText}</p>
              </div>
              <div className="rounded-xl border border-yellow-400/20 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-gray-500">Waypoints</p>
                <p className="mt-2 text-lg font-semibold text-white">{routeDetails.waypointCount}</p>
              </div>
            </div>
          )}
          <div className="relative">
            <div ref={setRouteMapElement} className="h-72 w-full overflow-hidden rounded-xl border border-yellow-400/20 bg-[#1f1b18]" />
          </div>
          {!routeDetails && !routeError && (
            <p className="text-xs text-gray-400">Enter pickup and dropoff addresses to calculate distance and travel time.</p>
          )}
          {routeError && <p className="text-red-400 text-xs">{routeError}</p>}
        </div>

      </div>

      <Separator className="bg-yellow-400/20" />

      {/* Transfer Type */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white flex items-center">
          <MapPin className="h-5 w-5 text-yellow-400 mr-2" />Transfer Type
        </h3>
        <div className="flex space-x-4">
          {(['one-way', 'round-trip'] as const).map(type => (
            <Button key={type} type="button" className={`flex-1 ${
              formData.transferType === type
                ? 'bg-yellow-400 text-black hover:bg-yellow-500'
                : 'border border-yellow-400/30 text-yellow-400 hover:bg-yellow-400 hover:text-black bg-transparent'
            }`} onClick={() => handleSelectChange('transferType', type)} disabled={isSubmitting}>
              {type === 'one-way' ? 'One Way' : 'Round Trip'}
            </Button>
          ))}
        </div>
        {errors.transferType && <p className="text-red-400 text-xs">{errors.transferType[0]}</p>}
      </div>

      {/* Round Trip Fields */}
      {formData.transferType === 'round-trip' && (
        <>
          <Separator className="bg-yellow-400/20" />
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center">
              <Clock className="h-5 w-5 text-yellow-400 mr-2" />Return Trip Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="returnDate" className="text-white">Return Date <span className="text-yellow-400">*</span></Label>
                <Input id="returnDate" name="returnDate" type="date" value={formData.returnDate} onChange={handleChange}
                  min={formData.pickupDate || new Date().toISOString().split('T')[0]} disabled={isSubmitting}
                  className={`bg-white/5 border-yellow-400/20 text-white [color-scheme:dark] ${errors.returnDate ? 'border-red-500' : ''}`} />
                {errors.returnDate && <p className="text-red-400 text-xs">{errors.returnDate[0]}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="returnTime" className="text-white">Return Time <span className="text-yellow-400">*</span></Label>
                <Input id="returnTime" name="returnTime" type="time" value={formData.returnTime} onChange={handleChange} disabled={isSubmitting}
                  className={`bg-white/5 border-yellow-400/20 text-white [color-scheme:dark] ${errors.returnTime ? 'border-red-500' : ''}`} />
                {errors.returnTime && <p className="text-red-400 text-xs">{errors.returnTime[0]}</p>}
              </div>
              <div className="space-y-2">
                <Label className="text-white">Service Hours <span className="text-yellow-400">*</span></Label>
                <Select value={formData.serviceHours} onValueChange={(v) => handleSelectChange('serviceHours', v)} disabled={isSubmitting}>
                  <SelectTrigger className={`bg-white/5 border-yellow-400/20 text-white ${errors.serviceHours ? 'border-red-500' : ''}`}>
                    <SelectValue placeholder="Select hours" />
                  </SelectTrigger>
                  <SelectContent className="bg-black border-yellow-400/20">
                    {[2,3,4,5,6,8,10,12,13,14,15,16,17,18,19,20,21,22,23,24].map(h => (
                      <SelectItem key={h} value={h.toString()} className="text-white hover:bg-yellow-400 hover:text-black">
                        {h} Hours
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.serviceHours && <p className="text-red-400 text-xs">{errors.serviceHours[0]}</p>}
              </div>
              <div className="space-y-2 md:col-span-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="returnPickupLocation" className="text-white">Return Pickup Location <span className="text-yellow-400">*</span></Label>
                    <div className="relative">
                      <Input
                        ref={returnPickupMainInputRef}
                        id="returnPickupLocation"
                        name="returnPickupLocation"
                        value={formData.returnPickupLocation}
                        onChange={handleChange}
                        placeholder="Enter return pickup address"
                        disabled={isSubmitting}
                        className={`pr-16 bg-white/5 border-yellow-400/20 text-white placeholder:text-gray-600 focus:border-yellow-400 ${errors.returnPickupLocation ? 'border-red-500' : ''}`}
                      />
                      <Button
                        type="button"
                        size="icon"
                        onClick={() => addWaypoint('returnPickupWaypoints')}
                        disabled={isSubmitting || formData.returnPickupWaypoints.length >= 10}
                        className="absolute right-2 top-1/2 h-9 w-9 -translate-y-1/2 bg-yellow-400 text-black hover:bg-yellow-500 disabled:opacity-50"
                        aria-label="Add return pickup waypoint"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    {errors.returnPickupLocation && <p className="text-red-400 text-xs">{errors.returnPickupLocation[0]}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="returnDropoffLocation" className="text-white">Return Dropoff Location <span className="text-yellow-400">*</span></Label>
                    <div className="relative">
                      <Input
                        ref={returnDropoffMainInputRef}
                        id="returnDropoffLocation"
                        name="returnDropoffLocation"
                        value={formData.returnDropoffLocation}
                        onChange={handleChange}
                        placeholder="Enter return dropoff address"
                        disabled={isSubmitting}
                        className={`pr-16 bg-white/5 border-yellow-400/20 text-white placeholder:text-gray-600 focus:border-yellow-400 ${errors.returnDropoffLocation ? 'border-red-500' : ''}`}
                      />
                      <Button
                        type="button"
                        size="icon"
                        onClick={() => addWaypoint('returnDropoffWaypoints')}
                        disabled={isSubmitting || formData.returnDropoffWaypoints.length >= 10}
                        className="absolute right-2 top-1/2 h-9 w-9 -translate-y-1/2 bg-yellow-400 text-black hover:bg-yellow-500 disabled:opacity-50"
                        aria-label="Add return dropoff waypoint"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    {errors.returnDropoffLocation && <p className="text-red-400 text-xs">{errors.returnDropoffLocation[0]}</p>}
                  </div>
                </div>
              </div>
              <div className="space-y-2 md:col-span-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-4">
                    {errors.returnPickupWaypoints && <p className="text-red-400 text-xs">{errors.returnPickupWaypoints[0]}</p>}
                    {formData.returnPickupWaypoints.length >= 10 && (
                      <p className="text-yellow-400 text-xs">You can add up to 10 return pickup waypoint fields.</p>
                    )}
                    {formData.returnPickupWaypoints.map((waypoint, index) => (
                      <div key={waypoint.id} className="space-y-2">
                        <Label htmlFor={`return-pickup-waypoint-${index}`} className="text-white">Waypoint</Label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-yellow-400" />
                          <Input
                            ref={(el) => { returnPickupWaypointRefs.current[index] = el }}
                            id={`return-pickup-waypoint-${index}`}
                            value={waypoint.value}
                            onChange={(e) => handleWaypointChange('returnPickupWaypoints', index, e.target.value)}
                            placeholder="Enter return pickup address"
                            disabled={isSubmitting}
                            className={`pl-10 pr-16 bg-white/5 border-yellow-400/20 text-white placeholder:text-gray-600 focus:border-yellow-400 ${returnPickupWaypointErrors[index]?.value ? 'border-red-500' : ''}`}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => removeWaypoint('returnPickupWaypoints', index)}
                            disabled={isSubmitting}
                            className="absolute right-2 top-1/2 h-9 w-9 -translate-y-1/2 text-yellow-400 hover:bg-yellow-400/10 hover:text-yellow-300"
                            aria-label={`Remove return pickup waypoint ${index + 1}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        {returnPickupWaypointErrors[index]?.value && <p className="text-red-400 text-xs">{returnPickupWaypointErrors[index].value?.[0]}</p>}
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    {errors.returnDropoffWaypoints && <p className="text-red-400 text-xs">{errors.returnDropoffWaypoints[0]}</p>}
                    {formData.returnDropoffWaypoints.length >= 10 && (
                      <p className="text-yellow-400 text-xs">You can add up to 10 return dropoff waypoint fields.</p>
                    )}
                    {formData.returnDropoffWaypoints.map((waypoint, index) => (
                      <div key={waypoint.id} className="space-y-2">
                        <Label htmlFor={`return-dropoff-waypoint-${index}`} className="text-white">Waypoint</Label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-yellow-400" />
                          <Input
                            ref={(el) => { returnDropoffWaypointRefs.current[index] = el }}
                            id={`return-dropoff-waypoint-${index}`}
                            value={waypoint.value}
                            onChange={(e) => handleWaypointChange('returnDropoffWaypoints', index, e.target.value)}
                            placeholder="Enter return dropoff address"
                            disabled={isSubmitting}
                            className={`pl-10 pr-16 bg-white/5 border-yellow-400/20 text-white placeholder:text-gray-600 focus:border-yellow-400 ${returnDropoffWaypointErrors[index]?.value ? 'border-red-500' : ''}`}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => removeWaypoint('returnDropoffWaypoints', index)}
                            disabled={isSubmitting}
                            className="absolute right-2 top-1/2 h-9 w-9 -translate-y-1/2 text-yellow-400 hover:bg-yellow-400/10 hover:text-yellow-300"
                            aria-label={`Remove return dropoff waypoint ${index + 1}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        {returnDropoffWaypointErrors[index]?.value && <p className="text-red-400 text-xs">{returnDropoffWaypointErrors[index].value?.[0]}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-3 md:col-span-2">
                <div className="flex items-center justify-between gap-4">
                  <Label className="text-white">Return Route Preview</Label>
                  {returnRouteDetails && (
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="rounded-full border border-yellow-400/20 bg-white/5 px-3 py-1 text-white">
                        Distance: {returnRouteDetails.distanceText}
                      </span>
                      <span className="rounded-full border border-yellow-400/20 bg-white/5 px-3 py-1 text-white">
                        Time: {returnRouteDetails.durationText}
                      </span>
                      <span className="rounded-full border border-yellow-400/20 bg-white/5 px-3 py-1 text-white">
                        Waypoints: {returnRouteDetails.waypointCount}
                      </span>
                    </div>
                  )}
                </div>
                <div ref={setReturnRouteMapElement} className="h-72 w-full overflow-hidden rounded-xl border border-yellow-400/20 bg-[#1f1b18]" />
                {!returnRouteDetails && !returnRouteError && (
                  <p className="text-xs text-gray-400">Enter return pickup and return dropoff addresses to see the map route.</p>
                )}
                {returnRouteError && <p className="text-red-400 text-xs">{returnRouteError}</p>}
              </div>
            </div>
          </div>
        </>
      )}

      <Separator className="bg-yellow-400/20" />

      {/* Service Details */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white flex items-center">
          <Users className="h-5 w-5 text-yellow-400 mr-2" />Service Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="passengers" className="text-white">Number of Passengers <span className="text-yellow-400">*</span></Label>
            <Input id="passengers" name="passengers" type="number" min="1" max="50" value={formData.passengers} onChange={handleChange}
              placeholder="e.g., 10" disabled={isSubmitting}
              className={`bg-white/5 border-yellow-400/20 text-white placeholder:text-gray-600 focus:border-yellow-400 ${errors.passengers ? 'border-red-500' : ''}`} />
            {errors.passengers && <p className="text-red-400 text-xs">{errors.passengers[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label className="text-white">Service Type <span className="text-yellow-400">*</span></Label>
            <Select value={formData.serviceType} onValueChange={(v) => handleSelectChange('serviceType', v)} disabled={isSubmitting}>
              <SelectTrigger className={`bg-white/5 border-yellow-400/20 text-white ${errors.serviceType ? 'border-red-500' : ''}`}>
                <SelectValue placeholder="Select service type" />
              </SelectTrigger>
              <SelectContent className="bg-black border-yellow-400/20">
                {serviceTypes.map(type => (
                  <SelectItem key={type} value={type} className="text-white hover:bg-yellow-400 hover:text-black">{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.serviceType && <p className="text-red-400 text-xs">{errors.serviceType[0]}</p>}
          </div>
          {selectedServiceInclusions.length > 0 && (
            <div className="space-y-4 md:col-span-2 pt-2">
              <div>
                <h4 className="text-white text-2xl font-medium mb-2">{formData.serviceType} Services</h4>
                <Separator className="bg-white/30" />
              </div>
              <div className="space-y-3">
                {selectedServiceInclusions.map((item) => (
                  <p key={item} className="text-white text-base">{item}</p>
                ))}
              </div>
            </div>
          )}
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="notes" className="text-white">Additional Notes</Label>
            <Textarea id="notes" name="notes" value={formData.notes} onChange={handleChange}
              placeholder="Any special requests or additional information..." rows={4} disabled={isSubmitting}
              className="bg-white/5 border-yellow-400/20 text-white placeholder:text-gray-600 focus:border-yellow-400" />
            {errors.notes && <p className="text-red-400 text-xs">{errors.notes[0]}</p>}
          </div>
        </div>
      </div>

      <Separator className="bg-yellow-400/20" />

      {/* Captcha */}
      <div className="space-y-2">
        <Label htmlFor="captcha" className="text-white">Verification <span className="text-yellow-400">*</span></Label>
        <div className="flex items-center space-x-4">
          <div className="w-auto relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
            <Input id="captcha" name="captcha" type="number" value={formData.captcha || ''} onChange={handleChange}
              placeholder="Enter answer" disabled={isSubmitting} min="1" max="20"
              className={`pl-10 bg-white/5 border-yellow-400/20 text-white placeholder:text-gray-600 focus:border-yellow-400 ${errors.captcha ? 'border-red-500' : ''}`} />
          </div>
          <div className="bg-yellow-400/10 px-4 py-2 rounded-lg border border-yellow-400/30">
            <span className="text-yellow-400 font-bold">{num1} + {num2} = ?</span>
          </div>
          <Button type="button" variant="outline" size="icon" onClick={generateNewCaptcha} disabled={isSubmitting}
            className="border-yellow-400/30 text-yellow-400 hover:bg-yellow-400 hover:text-black">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
              <path d="M21 3v5h-5"/>
              <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
              <path d="M3 21v-5h5"/>
            </svg>
          </Button>
        </div>
        {errors.captcha && <p className="text-red-400 text-xs">{errors.captcha[0]}</p>}
      </div>

      {/* Submit */}
      <Button type="submit" className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-6 text-lg" disabled={isSubmitting}>
        {isSubmitting
          ? <><Loader2 className="h-5 w-5 mr-2 animate-spin" />Submitting Booking...</>
          : <><Send className="h-5 w-5 mr-2" />Submit Booking Request</>
        }
      </Button>

      <p className="text-gray-500 text-xs text-center">
        Fields marked with <span className="text-yellow-400">*</span> are required.
        By submitting this form, you agree to our terms and conditions.
      </p>
    </form>
  )
}

export default BookingForm
