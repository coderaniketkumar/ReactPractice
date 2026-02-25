import { useState, useEffect } from 'react'
import Geolocation from './Geolocation'

const GeolocationContainer = () => {
  const [latitude, setLatitude] = useState<number | null>(null)
  const [longitude, setLongitude] = useState<number | null>(null)

  const handleSuccess = (position: GeolocationPosition) => {
    const { latitude, longitude } = position.coords
    setLatitude(latitude)
    setLongitude(longitude)
  }

  const handleError = (error: GeolocationPositionError) => {
    console.error('Geolocation error:', error.message)
  }

  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(handleSuccess, handleError)
    } else {
      console.error('Geolocation is not supported by this browser.')
    }
  }, [])

  return <Geolocation latitude={latitude} longitude={longitude}></Geolocation>
}

export default GeolocationContainer
