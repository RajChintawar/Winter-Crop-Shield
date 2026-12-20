
import { useState, type FormEvent } from 'react'
import { Check, CircleHelp, Flower2, Leaf, MapPin, Sprout, Wheat } from 'lucide-react'
import { api } from '../services/api'
import { useFarmFlow, type Language } from '../context/FarmFlowContext'
import type { Navigate } from '../App'
import { translations } from '../i18n/translations'

const crops = [
  { name: 'Potato', icon: Sprout },
  { name: 'Wheat', icon: Wheat },
  { name: 'Tomato', icon: Leaf },
  { name: 'Mustard', icon: Flower2 },
  { name: 'Chickpea', icon: Sprout },
]

const languages: { id: Language; label: string }[] = [
  { id: 'English', label: 'English' },
  { id: 'Hindi', label: 'हिन्दी' },
  { id: 'Telugu', label: 'తెలుగు' },
  { id: 'Marathi', label: 'मराठी' },
]

const locations = [
  { label: 'Choose a nearby place', name: '', latitude: '', longitude: '' },
  { label: 'Rampur, Uttar Pradesh', name: 'Rampur, Uttar Pradesh', latitude: '25.45', longitude: '81.85' },
  { label: 'Sitapur, Uttar Pradesh', name: 'Sitapur, Uttar Pradesh', latitude: '27.57', longitude: '80.68' },
  { label: 'Ludhiana, Punjab', name: 'Ludhiana, Punjab', latitude: '30.90', longitude: '75.85' },
  { label: 'Warangal, Telangana', name: 'Warangal, Telangana', latitude: '17.97', longitude: '79.60' },
]

const languageCodes: Record<Language, string> = {
  English: 'en',
  Hindi: 'hi',
  Telugu: 'te',
  Marathi: 'mr',
}

export function RegisterPage({ navigate }: { navigate: Navigate }) {
  const { setRegistration, language, setLanguage } = useFarmFlow()
  const t = translations[language].register

  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [farmName, setFarmName] = useState('')
  const [location, setLocation] = useState('')
  const [latitude, setLatitude] = useState('')
  const [longitude, setLongitude] = useState('')
  const [crop, setCrop] = useState('')
  const [acreage, setAcreage] = useState('')
  const [growthStage, setGrowthStage] = useState('')
  const [receiveAlerts, setReceiveAlerts] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')

  const applyPreset = (value: string) => {
    const preset = locations.find((item) => item.label === value)
    if (!preset) return
    setLocation(preset.name)
    setLatitude(preset.latitude)
    setLongitude(preset.longitude)
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    if (!crop || !growthStage) {
      setError(t.validation)
      return
    }

    setIsSaving(true)

    try {
      const farmer = await api.createFarmer({
        name: name.trim(),
        contact: contact.trim(),
        language,
        receiveAlerts,
      })

      const farm = await api.createFarm({
        farmerId: farmer.id,
        name: farmName.trim(),
        latitude: Number(latitude),
        longitude: Number(longitude),
        crop,
        acreage: Number(acreage),
        growthStage,
      })

      setRegistration(farmer, farm)
      document.documentElement.lang = languageCodes[language]
      navigate('/dashboard')
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : t.saveError,
      )
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="step-page register-page">
      <div className="step-intro">
        <span className="step-kicker">{t.kicker}</span>
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
      </div>

      <form className="registration-card" onSubmit={submit}>
        <section className="form-section" aria-labelledby="profile-heading">
          <div className="form-section-heading">
            <span className="form-section-icon"><Sprout size={19} /></span>
            <div>
              <h2 id="profile-heading">{t.details}</h2>
              <p>{t.detailsHelp}</p>
            </div>
          </div>

          <div className="form-grid">
            <label className="farm-field">
              <span>{t.name}</span>
              <input autoComplete="name" placeholder={t.namePlaceholder} value={name} onChange={(event) => setName(event.target.value)} maxLength={100} required />
            </label>

            <label className="farm-field">
              <span>{t.contact}</span>
              <input autoComplete="email" inputMode="email" placeholder={t.contactPlaceholder} value={contact} onChange={(event) => setContact(event.target.value)} maxLength={100} required />
              <small>{t.contactHelp}</small>
            </label>
          </div>

          <fieldset className="language-fieldset">
            <legend>{translations[language].preferredLanguage}</legend>
            <div className="language-pills">
              {languages.map((item) => (
                <button key={item.id} type="button" className={language === item.id ? 'selected' : ''} onClick={() => setLanguage(item.id)} aria-pressed={language === item.id}>
                  {item.label}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="consent-row">
            <input type="checkbox" checked={receiveAlerts} onChange={(event) => setReceiveAlerts(event.target.checked)} />
            <span>{t.alertsConsent}</span>
          </label>
        </section>

        <section className="form-section" aria-labelledby="farm-heading">
          <div className="form-section-heading">
            <span className="form-section-icon"><MapPin size={19} /></span>
            <div>
              <h2>{t.field}</h2>
              <p>{t.fieldHelp}</p>
            </div>
          </div>

          <label className="farm-field location-preset">
            <span>{t.quickLocation}</span>
            <select defaultValue={locations[0].label} onChange={(event) => applyPreset(event.target.value)}>
              {locations.map((item, index) => (
                <option key={item.label} value={item.label}>
                  {index === 0 ? t.chooseLocation : item.label}
                </option>
              ))}
            </select>
          </label>

          <div className="form-grid location-grid">
            <label className="farm-field">
              <span>{t.village}</span>
              <input placeholder={t.villagePlaceholder} value={location} onChange={(event) => setLocation(event.target.value)} maxLength={100} required />
            </label>

            <label className="farm-field">
              <span>{t.fieldName}</span>
              <input placeholder={t.fieldPlaceholder} value={farmName} onChange={(event) => setFarmName(event.target.value)} maxLength={100} required />
            </label>
          </div>

          <div className="form-grid coordinates-grid">
            <label className="farm-field">
              <span>{t.latitude}</span>
              <input inputMode="decimal" type="number" min="-90" max="90" step="any" placeholder="25.45" value={latitude} onChange={(event) => setLatitude(event.target.value)} required />
              <small>{t.northSouth}</small>
            </label>

            <label className="farm-field">
              <span>{t.longitude}</span>
              <input inputMode="decimal" type="number" min="-180" max="180" step="any" placeholder="81.85" value={longitude} onChange={(event) => setLongitude(event.target.value)} required />
              <small>{t.eastWest}</small>
            </label>
          </div>
        </section>

        <section className="form-section crop-section" aria-labelledby="crop-heading">
          <div className="form-section-heading">
            <span className="form-section-icon"><Leaf size={19} /></span>
            <div>
              <h2>{t.growing}</h2>
              <p>{t.cropHelp}</p>
            </div>
          </div>

          <div className="crop-picker">
            {crops.map((item, index) => {
              const Icon = item.icon

              return (
                <button
                  type="button"
                  key={item.name}
                  className={`crop-choice ${crop === item.name ? 'selected' : ''}`}
                  onClick={() => setCrop(item.name)}
                  aria-pressed={crop === item.name}
                >
                  <Icon size={24} />
                  <strong>{t.cropNames[index]}</strong>
                  <small>{t.cropNotes[index]}</small>
                  {crop === item.name && <Check className="crop-check" size={15} />}
                </button>
              )
            })}
          </div>

          <div className="crop-details-row">
            <label className="farm-field acreage-field">
              <span>{t.fieldSize}</span>
              <div className="input-with-unit">
                <input inputMode="decimal" type="number" min="0.1" max="10000" step="0.1" placeholder="e.g. 2" value={acreage} onChange={(event) => setAcreage(event.target.value)} required />
                <span>{t.acres}</span>
              </div>
            </label>

            <fieldset className="growth-fieldset">
              <legend>{t.growthStage}</legend>
              <div className="growth-options">
                {['seedling', 'vegetative', 'flowering', 'maturity'].map((stageId, index) => (
                  <button
                    type="button"
                    key={stageId}
                    className={growthStage === stageId ? 'selected' : ''}
                    onClick={() => setGrowthStage(stageId)}
                    aria-pressed={growthStage === stageId}
                  >
                    <strong>{t.stages[index]}</strong>
                    <small>{t.stageHelp[index]}</small>
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        </section>

        {error && (
          <div className="form-error" role="alert">
            <CircleHelp size={18} />
            <span>{error}</span>
            <button type="button" onClick={() => setError('')}>{t.dismiss}</button>
          </div>
        )}

        <div className="registration-submit">
          <p>{t.apiNotice}</p>
          <button className="primary-cta" type="submit" disabled={isSaving}>
            {isSaving
              ? <><span className="button-spinner" />{t.saving}</>
              : <>{t.submit} <span aria-hidden="true">→</span></>}
          </button>
          <small>{t.forecastNote}</small>
        </div>
      </form>

      <p className="privacy-note">
        <CircleHelp size={15} /> {t.privacy}
      </p>
    </div>
  )
}
