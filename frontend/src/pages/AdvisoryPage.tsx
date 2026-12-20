
import { useState } from 'react'
import useSWR from 'swr'
import { AudioLines, Check, CircleHelp, Leaf, LoaderCircle, RefreshCw, ShieldCheck, Sun } from 'lucide-react'
import type { Navigate } from '../App'
import { StepEmpty } from '../components/StepEmpty'
import { useFarmFlow } from '../context/FarmFlowContext'
import type { Language } from '../context/FarmFlowContext'
import { api } from '../services/api'

const safeSteps = {
  English: [
    { title: 'Before sunset', text: 'If frost is forecast, consider light irrigation before sunset. Avoid leaving standing water in the field.' },
    { title: 'At first light', text: 'Check a few plants in different parts of the field. Note any leaves that look dry, dark, or water-soaked.' },
    { title: 'Before treating', text: 'Ask a local agriculture expert to confirm what you see. Do not choose a treatment from weather risk alone.' },
  ],
  Hindi: [
    { title: 'सूर्यास्त से पहले', text: 'पाला पड़ने का अनुमान हो तो सूर्यास्त से पहले हल्की सिंचाई पर विचार करें। खेत में पानी जमा न होने दें।' },
    { title: 'सुबह जल्दी', text: 'खेत के अलग-अलग हिस्सों में कुछ पौधों की जाँच करें। सूखी, गहरी या पानी जैसी दिखने वाली पत्तियों पर ध्यान दें।' },
    { title: 'उपचार से पहले', text: 'स्थानीय कृषि विशेषज्ञ से लक्षणों की पुष्टि करवाएँ। केवल मौसम के जोखिम के आधार पर उपचार न चुनें।' },
  ],
  Telugu: [
    { title: 'సూర్యాస్తమయానికి ముందు', text: 'మంచు పడే అవకాశం ఉంటే సూర్యాస్తమయానికి ముందు తేలికపాటి నీటిపారుదల చేయండి. పొలంలో నీరు నిల్వ ఉండనివ్వకండి.' },
    { title: 'తెల్లవారుజామున', text: 'పొలంలోని వేర్వేరు ప్రాంతాల్లో కొన్ని మొక్కలను పరిశీలించండి. ఎండిన, నల్లగా లేదా నీటితో తడిసినట్లున్న ఆకులను గమనించండి.' },
    { title: 'చికిత్సకు ముందు', text: 'మీరు గమనించిన లక్షణాలను స్థానిక వ్యవసాయ నిపుణుడితో నిర్ధారించుకోండి. వాతావరణ ప్రమాదం ఆధారంగా మాత్రమే చికిత్స ఎంచుకోవద్దు.' },
  ],
  Marathi: [
    { title: 'सूर्यास्तापूर्वी', text: 'दंव पडण्याचा अंदाज असल्यास सूर्यास्तापूर्वी हलके सिंचन करण्याचा विचार करा. शेतात पाणी साचू देऊ नका.' },
    { title: 'पहाटे', text: 'शेताच्या वेगवेगळ्या भागांतील काही रोपांची तपासणी करा. सुकलेली, काळी किंवा पाण्याने भिजल्यासारखी दिसणारी पाने नोंदवा.' },
    { title: 'उपचार करण्यापूर्वी', text: 'तुम्हाला दिसणाऱ्या लक्षणांची खात्री स्थानिक कृषी तज्ज्ञांकडून करून घ्या. केवळ हवामानाच्या धोक्यावरून उपचार निवडू नका.' },
  ],
}

const ui = {
  English: {
    kicker: 'STEP 4 · A SIMPLE ACTION PLAN', heading: 'Small steps for a safer field',
    loading: 'Preparing simple guidance…', error: 'Could not reach the advisory service.',
    fallback: 'Showing safe general guidance. You can try again.', retry: 'Retry',
    safe: 'Safe general guidance', weather: 'Weather-aware guidance',
    steps: 'Three steps for your field', step: 'STEP',
    chemical: 'No pesticide or dosage guesswork', listen: 'LISTEN IN',
    prefer: 'Prefer to listen?', hear: 'Hear your action plan in a clear voice.',
    preparing: 'Preparing voice…', listenButton: 'Listen to advice',
    voiceUnavailable: 'Voice audio is not available in demo mode.',
    audioError: 'Audio could not be played. Please try again.',
    alerts: 'Keep an eye on your farm alerts.', go: 'Go to alerts',
  },
  Hindi: {
    kicker: 'चरण 4 · सरल कार्य योजना', heading: 'खेत को सुरक्षित रखने के छोटे कदम',
    loading: 'सरल सलाह तैयार हो रही है…', error: 'सलाह सेवा से संपर्क नहीं हो सका।',
    fallback: 'सामान्य सुरक्षित सलाह दिखाई जा रही है। फिर कोशिश करें।', retry: 'फिर कोशिश करें',
    safe: 'सामान्य सुरक्षित सलाह', weather: 'मौसम आधारित सलाह',
    steps: 'आपके खेत के लिए तीन कदम', step: 'कदम',
    chemical: 'कीटनाशक या खुराक का अनुमान नहीं', listen: 'इस भाषा में सुनें',
    prefer: 'क्या आप सुनना पसंद करेंगे?', hear: 'अपनी कार्य योजना स्पष्ट आवाज़ में सुनें।',
    preparing: 'आवाज़ तैयार हो रही है…', listenButton: 'सलाह सुनें',
    voiceUnavailable: 'डेमो मोड में ऑडियो उपलब्ध नहीं है।',
    audioError: 'ऑडियो नहीं चल सका। फिर कोशिश करें।',
    alerts: 'अपने खेत के अलर्ट पर नज़र रखें।', go: 'अलर्ट देखें',
  },
  Telugu: {
    kicker: 'దశ 4 · సరళమైన కార్యాచరణ ప్రణాళిక', heading: 'పొలాన్ని సురక్షితంగా ఉంచే చిన్న చర్యలు',
    loading: 'సూచనలు సిద్ధమవుతున్నాయి…', error: 'సలహా సేవను చేరుకోలేకపోయాము.',
    fallback: 'సాధారణ సురక్షిత సూచనలు చూపిస్తున్నాము. మళ్లీ ప్రయత్నించండి.', retry: 'మళ్లీ ప్రయత్నించండి',
    safe: 'సాధారణ సురక్షిత సూచనలు', weather: 'వాతావరణ ఆధారిత సూచనలు',
    steps: 'మీ పొలానికి మూడు చర్యలు', step: 'దశ',
    chemical: 'పురుగుమందు లేదా మోతాదుపై ఊహాగానాలు లేవు', listen: 'ఈ భాషలో వినండి',
    prefer: 'వినాలనుకుంటున్నారా?', hear: 'మీ కార్యాచరణ ప్రణాళికను స్పష్టమైన స్వరంలో వినండి.',
    preparing: 'ఆడియో సిద్ధమవుతోంది…', listenButton: 'సలహా వినండి',
    voiceUnavailable: 'డెమో మోడ్‌లో ఆడియో అందుబాటులో లేదు.',
    audioError: 'ఆడియో ప్లే కాలేదు. మళ్లీ ప్రయత్నించండి.',
    alerts: 'మీ పొలం అలర్ట్‌లను గమనించండి.', go: 'అలర్ట్‌లకు వెళ్లండి',
  },
  Marathi: {
    kicker: 'टप्पा 4 · सोपी कृती योजना', heading: 'शेत सुरक्षित ठेवण्यासाठी छोटी पावले',
    loading: 'सोपे मार्गदर्शन तयार होत आहे…', error: 'सल्ला सेवा उपलब्ध नाही.',
    fallback: 'सामान्य सुरक्षित मार्गदर्शन दाखवले जात आहे. पुन्हा प्रयत्न करा.', retry: 'पुन्हा प्रयत्न करा',
    safe: 'सामान्य सुरक्षित मार्गदर्शन', weather: 'हवामानावर आधारित मार्गदर्शन',
    steps: 'तुमच्या शेतासाठी तीन पावले', step: 'टप्पा',
    chemical: 'कीटकनाशक किंवा डोसाचा अंदाज नाही', listen: 'या भाषेत ऐका',
    prefer: 'ऐकायला आवडेल का?', hear: 'तुमची कृती योजना स्पष्ट आवाजात ऐका.',
    preparing: 'आवाज तयार होत आहे…', listenButton: 'सल्ला ऐका',
    voiceUnavailable: 'डेमो मोडमध्ये ऑडिओ उपलब्ध नाही.',
    audioError: 'ऑडिओ सुरू झाला नाही. पुन्हा प्रयत्न करा.',
    alerts: 'तुमच्या शेतातील अलर्टकडे लक्ष ठेवा.', go: 'अलर्ट पहा',
  },
} satisfies Record<Language, Record<string, string>>

export function AdvisoryPage({ navigate }: { navigate: Navigate }) {
  const { farmer, farm, language } = useFarmFlow()
  const t = ui[language]
  const [voiceLoading, setVoiceLoading] = useState(false)
  const [voiceNotice, setVoiceNotice] = useState('')
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null)

  const { data: riskData } = useSWR(
    farm ? ['risk', farm.id] : null,
    ([, id]) => api.getRisk(id),
    { revalidateOnFocus: false },
  )

  const level = riskData?.frostRisk?.level ?? 'MEDIUM'

  const advisoryQuery = useSWR(
    farm && farmer ? ['advisory', farm.id, language, level] : null,
    ([, , preferredLanguage, riskLevel]) =>
      api.createAdvisory({ crop: farm!.crop, language: preferredLanguage, riskLevel }),
    { revalidateOnFocus: false, revalidateOnReconnect: false, shouldRetryOnError: false },
  )

  if (!farm || !farmer) return <StepEmpty navigate={navigate} />

  const playAdvice = async () => {
    if (audioElement) {
      audioElement.pause()
      setAudioElement(null)
    }

    setVoiceNotice('')
    setVoiceLoading(true)

    try {
      const response = await api.createAdvisory({
        crop: farm.crop,
        language,
        riskLevel: level,
        includeAudio: true,
      })

      if (!response.audioAvailable || !response.audioBase64) {
        setVoiceNotice(response.audioUnavailableReason || t.voiceUnavailable)
        return
      }

      const bytes = Uint8Array.from(atob(response.audioBase64), character => character.charCodeAt(0))
      const audioUrl = URL.createObjectURL(new Blob([bytes], { type: 'audio/mpeg' }))
      const player = new Audio(audioUrl)

      player.onended = () => {
        URL.revokeObjectURL(audioUrl)
        setAudioElement(null)
      }

      setAudioElement(player)
      await player.play()
    } catch (error) {
      setVoiceNotice(error instanceof Error ? error.message : t.audioError)
    } finally {
      setVoiceLoading(false)
    }
  }

  const content = advisoryQuery.data
  const steps = Array.isArray(content?.steps) && content.steps.length >= 3
    ? content.steps.slice(0, 3)
    : safeSteps[language]

  return (
    <div className="step-page advisory-page">
      <div className="step-intro">
        <span className="step-kicker">{t.kicker}</span>
        <h1>{t.heading}</h1>
        <p>For {farm.crop} in the {farm.growthStage} stage · {farmer.name}</p>
      </div>

      {advisoryQuery.isLoading && (
        <div className="advisory-loading" role="status">
          <LoaderCircle size={20} className="spinning" />{t.loading}
        </div>
      )}

      {advisoryQuery.error && (
        <div className="inline-error" role="alert">
          <CircleHelp size={19} />
          <div><strong>{t.error}</strong><span>{t.fallback}</span></div>
          <button onClick={() => void advisoryQuery.mutate()}>
            <RefreshCw size={16} />{t.retry}
          </button>
        </div>
      )}

      {content?.text && (
        <div className="advisory-summary">
          <ShieldCheck size={20} />
          <p>{content.text}</p>
          <span>
            {language} · {content.generatedBy === 'deterministic-safe-guidance' ? t.safe : t.weather}
          </span>
        </div>
      )}

      <section className="action-plan-cards" aria-label={t.steps}>
        {steps.map((step: { title: string; text: string }, index: number) => (
          <article className="action-plan-card" key={`${language}-${index}`}>
            <span className="action-plan-number">{index + 1}</span>
            <span className="action-plan-icon">
              {index === 0 ? <Sun size={22} /> : index === 1 ? <Leaf size={22} /> : <ShieldCheck size={22} />}
            </span>
            <span className="action-plan-label">{t.step} {index + 1}</span>
            <h2>{step.title}</h2>
            <p>{step.text}</p>
            {index === 2 && (
              <span className="no-chemical-note"><Check size={14} />{t.chemical}</span>
            )}
          </article>
        ))}
      </section>

      <section className="listen-card">
        <div>
          <span className="step-kicker">{t.listen} {language.toUpperCase()}</span>
          <h2>{t.prefer}</h2>
          <p>{t.hear}</p>
        </div>
        <button className="listen-button" onClick={() => void playAdvice()} disabled={voiceLoading}>
          {voiceLoading
            ? <LoaderCircle size={20} className="spinning" />
            : <AudioLines size={21} />}
          <span>{voiceLoading ? t.preparing : t.listenButton}</span>
        </button>
      </section>

      {voiceNotice && <p className="voice-note" role="status">{voiceNotice}</p>}

      <div className="step-next-row">
        <span>{t.alerts}</span>
        <button className="primary-cta" onClick={() => navigate('/alerts')}>
          {t.go} <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  )
}
