import type { Language } from '../context/FarmFlowContext'
import { useEffect, useState, type FormEvent, type DragEvent } from 'react'
import useSWR from 'swr'
import { AlertTriangle, Camera, Check, CloudSun, ImagePlus, LoaderCircle, ShieldAlert, Sprout } from 'lucide-react'
import type { Navigate } from '../App'
import { StepEmpty } from '../components/StepEmpty'
import { useFarmFlow } from '../context/FarmFlowContext'
import { api } from '../services/api'

const text = {
  English: [
    'STEP 3 · LEAF PHOTO CHECK', 'Notice something on a leaf?', 'Take a clear photo. The weather around your farm helps put what we see in context.',
    'Demo mode:', 'Your photo is sent to the local API only. S3 storage and Bedrock AI are not connected, so no AI diagnosis will be returned.',
    'YOUR', 'FIELD', 'Take or upload a leaf photo', 'MAX 5 MB', 'Take or upload leaf photo',
    'Tap to use your camera, browse files, or drop a photo here.', 'JPG, PNG or WebP · under 5 MB',
    'Choose another photo', 'Choose a JPG, PNG, or WebP leaf photo.', 'That photo is over 5 MB. Choose a smaller image.',
    'Take or choose a clear photo of one leaf first.', 'Could not read that photo. Please choose it again.',
    'WHAT HAPPENS NEXT', 'A careful, weather-aware check', 'Send leaf photo securely', 'Check local weather',
    'Prepare assistive observations', 'Cold injury and fungal disease can look different. High humidity or low temperature alone cannot confirm infection.',
    'Preparing assessment…', 'Check this leaf', 'We couldn’t complete the leaf check.', 'Try again',
    'LEAF CHECK RESULT', 'What we can observe', 'Assistive assessment — not a guaranteed diagnosis',
    'No Bedrock model is connected in demo mode. This response is safe fallback guidance, not AI analysis.',
    'What we see', 'Possible causes', 'Frost or cold injury', 'No cold-injury finding was returned.',
    'Possible fungal condition', 'No fungal finding was returned. Weather alone cannot confirm one.',
    'Why weather matters', 'Current weather context was not available for this assessment.',
    'Safe next steps', 'Ask a local agriculture expert to inspect the crop before treatment.',
    'This is an assistive assessment, not a guaranteed diagnosis. Ask a local agriculture expert before treatment.',
    'Continue to action plan', 'Could not prepare an assessment. Please try again.'
  ],
  Hindi: [
    'चरण 3 · पत्ती की तस्वीर जाँच', 'क्या पत्ती पर कुछ असामान्य दिख रहा है?', 'एक साफ तस्वीर लें। आपके खेत का मौसम दिखाई देने वाले लक्षणों को समझने में मदद करता है।',
    'डेमो मोड:', 'आपकी तस्वीर केवल स्थानीय API पर भेजी जाती है। S3 और Bedrock AI जुड़े नहीं हैं, इसलिए AI निदान उपलब्ध नहीं होगा।',
    'आपकी', 'फसल', 'पत्ती की तस्वीर लें या अपलोड करें', 'अधिकतम 5 MB', 'पत्ती की तस्वीर लें या अपलोड करें',
    'कैमरा इस्तेमाल करें, फ़ाइल चुनें या तस्वीर यहाँ छोड़ें।', 'JPG, PNG या WebP · 5 MB से कम',
    'दूसरी तस्वीर चुनें', 'JPG, PNG या WebP तस्वीर चुनें।', 'तस्वीर 5 MB से बड़ी है। छोटी तस्वीर चुनें।',
    'पहले एक पत्ती की साफ तस्वीर लें या चुनें।', 'तस्वीर पढ़ी नहीं जा सकी। कृपया फिर चुनें।',
    'आगे क्या होगा', 'मौसम को ध्यान में रखकर जाँच', 'पत्ती की तस्वीर सुरक्षित भेजें', 'स्थानीय मौसम जाँचें',
    'सहायक जानकारी तैयार करें', 'ठंड से नुकसान और फफूंद रोग अलग दिख सकते हैं। केवल अधिक नमी या कम तापमान से संक्रमण की पुष्टि नहीं होती।',
    'आकलन तैयार हो रहा है…', 'इस पत्ती की जाँच करें', 'पत्ती की जाँच पूरी नहीं हो सकी।', 'फिर कोशिश करें',
    'पत्ती जाँच का परिणाम', 'हम क्या देख सकते हैं', 'सहायक आकलन — निश्चित निदान नहीं',
    'डेमो मोड में Bedrock मॉडल जुड़ा नहीं है। यह सुरक्षित वैकल्पिक मार्गदर्शन है, AI विश्लेषण नहीं।',
    'क्या दिखाई दे रहा है', 'संभावित कारण', 'पाला या ठंड से नुकसान', 'ठंड से नुकसान का कोई निष्कर्ष नहीं मिला।',
    'संभावित फफूंद की स्थिति', 'फफूंद का कोई निष्कर्ष नहीं मिला। केवल मौसम से पुष्टि नहीं होती।',
    'मौसम क्यों महत्वपूर्ण है', 'इस आकलन के लिए मौजूदा मौसम की जानकारी उपलब्ध नहीं थी।',
    'सुरक्षित अगले कदम', 'उपचार से पहले स्थानीय कृषि विशेषज्ञ से फसल की जाँच करवाएँ।',
    'यह सहायक आकलन है, निश्चित निदान नहीं। उपचार से पहले स्थानीय कृषि विशेषज्ञ से सलाह लें।',
    'कार्य योजना देखें', 'आकलन तैयार नहीं हो सका। कृपया फिर कोशिश करें।'
  ],
  Telugu: [
    'దశ 3 · ఆకు ఫోటో తనిఖీ', 'ఆకుపై ఏదైనా అసాధారణంగా కనిపిస్తోందా?', 'స్పష్టమైన ఫోటో తీయండి. మీ పొలం వాతావరణం కనిపించే లక్షణాలను అర్థం చేసుకోవడంలో సహాయపడుతుంది.',
    'డెమో మోడ్:', 'మీ ఫోటో స్థానిక APIకి మాత్రమే పంపబడుతుంది. S3 మరియు Bedrock AI అనుసంధానం కాలేదు. కాబట్టి AI నిర్ధారణ అందదు.',
    'మీ', 'పంట', 'ఆకు ఫోటో తీయండి లేదా అప్‌లోడ్ చేయండి', 'గరిష్టం 5 MB', 'ఆకు ఫోటో తీయండి లేదా అప్‌లోడ్ చేయండి',
    'కెమెరా ఉపయోగించండి, ఫైల్ ఎంచుకోండి లేదా ఫోటోను ఇక్కడ వదలండి.', 'JPG, PNG లేదా WebP · 5 MB కంటే తక్కువ',
    'మరొక ఫోటో ఎంచుకోండి', 'JPG, PNG లేదా WebP ఫోటో ఎంచుకోండి.', 'ఫోటో 5 MB కంటే పెద్దది. చిన్న ఫోటో ఎంచుకోండి.',
    'ముందుగా ఒక ఆకు యొక్క స్పష్టమైన ఫోటో ఎంచుకోండి.', 'ఫోటోను చదవలేకపోయాం. మళ్లీ ఎంచుకోండి.',
    'తర్వాత ఏమి జరుగుతుంది', 'వాతావరణాన్ని పరిగణనలోకి తీసుకునే తనిఖీ', 'ఆకు ఫోటోను సురక్షితంగా పంపండి', 'స్థానిక వాతావరణాన్ని తనిఖీ చేయండి',
    'సహాయక పరిశీలనలను సిద్ధం చేయండి', 'చలి వల్ల నష్టం మరియు శిలీంధ్ర వ్యాధి వేర్వేరుగా కనిపించవచ్చు. అధిక తేమ లేదా తక్కువ ఉష్ణోగ్రత మాత్రమే సంక్రమణను నిర్ధారించవు.',
    'అంచనా సిద్ధమవుతోంది…', 'ఈ ఆకును తనిఖీ చేయండి', 'ఆకు తనిఖీ పూర్తి కాలేదు.', 'మళ్లీ ప్రయత్నించండి',
    'ఆకు తనిఖీ ఫలితం', 'మనం గమనించగలిగినవి', 'సహాయక అంచనా — ఖచ్చితమైన నిర్ధారణ కాదు',
    'డెమో మోడ్‌లో Bedrock మోడల్ అనుసంధానం కాలేదు. ఇది సురక్షిత ప్రత్యామ్నాయ సూచన మాత్రమే, AI విశ్లేషణ కాదు.',
    'మనం గమనించినవి', 'సంభావ్య కారణాలు', 'మంచు లేదా చలి వల్ల నష్టం', 'చలి వల్ల నష్టానికి సంబంధించిన సమాచారం అందలేదు.',
    'సంభావ్య శిలీంధ్ర పరిస్థితి', 'శిలీంధ్రాలకు సంబంధించిన సమాచారం అందలేదు. వాతావరణం మాత్రమే నిర్ధారించదు.',
    'వాతావరణం ఎందుకు ముఖ్యం', 'ఈ అంచనాకు ప్రస్తుత వాతావరణ సమాచారం అందుబాటులో లేదు.',
    'తదుపరి సురక్షిత చర్యలు', 'చికిత్సకు ముందు స్థానిక వ్యవసాయ నిపుణుడితో పంటను తనిఖీ చేయించండి.',
    'ఇది సహాయక అంచనా మాత్రమే, ఖచ్చితమైన నిర్ధారణ కాదు. చికిత్సకు ముందు వ్యవసాయ నిపుణుడిని సంప్రదించండి.',
    'చర్యల ప్రణాళికకు కొనసాగండి', 'అంచనాను సిద్ధం చేయలేకపోయాం. మళ్లీ ప్రయత్నించండి.'
  ],
  Marathi: [
    'टप्पा 3 · पानाच्या फोटोची तपासणी', 'पानावर काही असामान्य दिसत आहे का?', 'एक स्पष्ट फोटो घ्या. तुमच्या शेतातील हवामान लक्षणे समजून घेण्यास मदत करते.',
    'डेमो मोड:', 'तुमचा फोटो फक्त स्थानिक API कडे पाठवला जातो. S3 आणि Bedrock AI जोडलेले नाहीत, त्यामुळे AI निदान उपलब्ध होणार नाही.',
    'तुमचे', 'पीक', 'पानाचा फोटो काढा किंवा अपलोड करा', 'कमाल 5 MB', 'पानाचा फोटो काढा किंवा अपलोड करा',
    'कॅमेरा वापरा, फाइल निवडा किंवा फोटो येथे टाका.', 'JPG, PNG किंवा WebP · 5 MB पेक्षा कमी',
    'दुसरा फोटो निवडा', 'JPG, PNG किंवा WebP फोटो निवडा.', 'फोटो 5 MB पेक्षा मोठा आहे. लहान फोटो निवडा.',
    'प्रथम एका पानाचा स्पष्ट फोटो निवडा.', 'फोटो वाचता आला नाही. कृपया पुन्हा निवडा.',
    'पुढे काय होईल', 'हवामानाचा विचार करून तपासणी', 'पानाचा फोटो सुरक्षितपणे पाठवा', 'स्थानिक हवामान तपासा',
    'सहाय्यक निरीक्षणे तयार करा', 'थंडीमुळे होणारे नुकसान आणि बुरशीजन्य रोग वेगळे दिसू शकतात. केवळ जास्त आर्द्रता किंवा कमी तापमानामुळे संसर्ग निश्चित होत नाही.',
    'मूल्यांकन तयार होत आहे…', 'या पानाची तपासणी करा', 'पानाची तपासणी पूर्ण करता आली नाही.', 'पुन्हा प्रयत्न करा',
    'पान तपासणीचा निकाल', 'आपण काय पाहू शकतो', 'सहाय्यक मूल्यांकन — निश्चित निदान नाही',
    'डेमो मोडमध्ये Bedrock मॉडेल जोडलेले नाही. हे सुरक्षित पर्यायी मार्गदर्शन आहे, AI विश्लेषण नाही.',
    'काय दिसत आहे', 'संभाव्य कारणे', 'दंव किंवा थंडीमुळे नुकसान', 'थंडीमुळे नुकसानीचा निष्कर्ष मिळाला नाही.',
    'संभाव्य बुरशीजन्य स्थिती', 'बुरशीचा निष्कर्ष मिळाला नाही. केवळ हवामानावरून खात्री होत नाही.',
    'हवामान महत्त्वाचे का आहे', 'या मूल्यांकनासाठी सध्याची हवामान माहिती उपलब्ध नव्हती.',
    'पुढील सुरक्षित उपाय', 'उपचार करण्यापूर्वी स्थानिक कृषी तज्ज्ञांकडून पिकाची तपासणी करून घ्या.',
    'हे सहाय्यक मूल्यांकन आहे, निश्चित निदान नाही. उपचारापूर्वी स्थानिक कृषी तज्ज्ञांचा सल्ला घ्या.',
    'कृती योजनेकडे जा', 'मूल्यांकन तयार करता आले नाही. पुन्हा प्रयत्न करा.'
  ]
} satisfies Record<Language, string[]>

export function DiagnosePage({ navigate }: { navigate: Navigate }) {
  const { farmer, farm, language } = useFarmFlow()
  const t = text[language]
  const [file, setFile] = useState<File | null>(null)
  const [photoUrl, setPhotoUrl] = useState('')
  const [fileError, setFileError] = useState('')
  const [requestError, setRequestError] = useState('')
  const [result, setResult] = useState<any>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const statusQuery = useSWR('service-status', api.getStatus, {
    revalidateOnFocus: false,
    shouldRetryOnError: false,
  })
  const mockMode = !statusQuery.data || statusQuery.data.mode === 'mock'

  useEffect(() => {
    if (!file) {
      setPhotoUrl('')
      return
    }
    const url = URL.createObjectURL(file)
    setPhotoUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  if (!farm || !farmer) return <StepEmpty navigate={navigate} />

  const acceptFile = (nextFile?: File) => {
    setFileError('')
    setRequestError('')
    setResult(null)
    if (!nextFile) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(nextFile.type)) {
      setFileError(t[14])
      return
    }
    if (nextFile.size > 5 * 1024 * 1024) {
      setFileError(t[15])
      return
    }
    setFile(nextFile)
  }

  const dropPhoto = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault()
    acceptFile(event.dataTransfer.files[0])
  }

  const submit = async (event?: FormEvent) => {
    event?.preventDefault()
    if (!file) {
      setFileError(t[16])
      return
    }
    setIsSubmitting(true)
    setRequestError('')
    try {
      const imageBase64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => {
          const base64 = String(reader.result || '').split(',')[1]
          if (base64) resolve(base64)
          else reject(new Error(t[17]))
        }
        reader.onerror = () => reject(new Error(t[17]))
        reader.readAsDataURL(file)
      })
      const response = await api.createDiagnosis({
        farmId: farm.id,
        imageBase64,
        mimeType: file.type,
      })
      setResult(response.assessment)
    } catch (error) {
      setRequestError(error instanceof Error ? error.message : t[49])
    } finally {
      setIsSubmitting(false)
    }
  }

  const assessment = result
  const possibleConditions = Array.isArray(assessment?.possibleConditions)
    ? assessment.possibleConditions : []
  const coldConditions = possibleConditions.filter((item: any) => /frost|cold|chill/i.test(item.name || ''))
  const fungalConditions = possibleConditions.filter((item: any) => /fung|blight|rust|mildew|rot/i.test(item.name || ''))
  const otherConditions = possibleConditions.filter((item: any) => !coldConditions.includes(item) && !fungalConditions.includes(item))

  return (
    <div className="step-page diagnose-page">
      <div className="step-intro">
        <span className="step-kicker">{t[0]}</span>
        <h1>{t[1]}</h1>
        <p>{t[2]}</p>
      </div>

      {mockMode && (
        <div className="mode-note">
          <CloudSun size={18} />
          <span><strong>{t[3]}</strong> {t[4]}</span>
        </div>
      )}

      <form className="diagnose-layout" onSubmit={submit}>
        <section className="photo-card" aria-labelledby="photo-title">
          <div className="section-title-row">
            <div>
              <span className="step-kicker">{t[5]} {farm.crop.toUpperCase()} {t[6]}</span>
              <h2 id="photo-title">{t[8]}</h2>
            </div>
            <span className="photo-limit">{t[9]}</span>
          </div>

          <label className={`photo-dropzone ${photoUrl ? 'has-photo' : ''}`} onDragOver={(event) => event.preventDefault()} onDrop={dropPhoto}>
            <input type="file" accept="image/jpeg,image/png,image/webp" capture="environment" onChange={(event) => acceptFile(event.target.files?.[0])} aria-label={t[8]} />
            {photoUrl ? (
              <>
                <img src={photoUrl} alt="Selected crop leaf preview" />
                <span className="photo-change-hint"><ImagePlus size={18} /> {t[13]}</span>
              </>
            ) : (
              <span className="photo-prompt">
                <span className="photo-prompt-icon"><Camera size={27} /></span>
                <strong>{t[10]}</strong>
                <span>{t[11]}</span>
                <small>{t[12]}</small>
              </span>
            )}
          </label>

          {fileError && <p className="field-error" role="alert">{fileError}</p>}

          <div className="photo-context">
            <Sprout size={17} />
            <span><strong>{farm.crop}</strong> · {farm.growthStage} stage · {farm.name}</span>
          </div>

          <button className="primary-cta diagnose-submit" type="submit" disabled={isSubmitting || !file}>
            {isSubmitting
              ? <><LoaderCircle className="spinning" size={19} /> {t[24]}</>
              : <>{t[25]} <span aria-hidden="true">→</span></>}
          </button>
        </section>

        <aside className="diagnosis-process-card">
          <span className="step-kicker">{t[18]}</span>
          <h2>{t[19]}</h2>
          <ol className={`diagnosis-process ${isSubmitting ? 'processing' : ''}`}>
            {[t[20], t[21], t[22]].map((step, index) => (
              <li key={step} className={isSubmitting && index === 0 ? 'current' : ''}>
                <span className="process-index">
                  {isSubmitting && index === 0 ? <LoaderCircle size={16} className="spinning" /> : index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <p>{t[23]}</p>
        </aside>
      </form>

      {requestError && (
        <div className="inline-error" role="alert">
          <AlertTriangle size={19} />
          <div><strong>{t[26]}</strong><span>{requestError}</span></div>
          <button onClick={() => void submit()} disabled={isSubmitting}>{t[27]}</button>
        </div>
      )}

      {assessment && (
        <section className="assessment-results" aria-labelledby="assessment-title">
          <div className="assessment-heading">
            <div><span className="step-kicker">{t[28]}</span><h2 id="assessment-title">{t[29]}</h2></div>
            <span className="uncertainty-badge"><ShieldAlert size={16} /> {t[30]}</span>
          </div>

          {mockMode && <div className="mode-note"><AlertTriangle size={18} /><span>{t[31]}</span></div>}

          <div className="result-card-grid">
            <article className="result-card">
              <span className="result-card-number">A</span>
              <h3>{t[32]}</h3>
              {assessment.visibleObservations?.length
                ? <ul>{assessment.visibleObservations.map((item: string, index: number) => <li key={index}>{item}</li>)}</ul>
                : <p>{t[32]}</p>}
            </article>

            <article className="result-card">
              <span className="result-card-number">B</span>
              <h3>{t[33]}</h3>
              <div className="cause-group frost-cause">
                <strong>{t[34]}</strong>
                {coldConditions.length
                  ? coldConditions.map((item: any) => <p key={item.name}>{item.name}{item.evidence ? ` — ${item.evidence}` : ''}</p>)
                  : <p>{t[35]}</p>}
              </div>
              <div className="cause-group fungal-cause">
                <strong>{t[36]}</strong>
                {fungalConditions.length
                  ? fungalConditions.map((item: any) => <p key={item.name}>{item.name}{item.evidence ? ` — ${item.evidence}` : ''}</p>)
                  : <p>{t[37]}</p>}
              </div>
              {otherConditions.map((item: any) => <p key={item.name}>{item.name}: {item.evidence}</p>)}
            </article>

            <article className="result-card weather-reasoning-card">
              <span className="result-card-number">C</span>
              <h3>{t[38]}</h3>
              <p>{assessment.weatherReasoning || t[39]}</p>
            </article>

            <article className="result-card safe-steps-card">
              <span className="result-card-number">D</span>
              <h3>{t[40]}</h3>
              {assessment.safeNextSteps?.length
                ? <ol>{assessment.safeNextSteps.map((item: string, index: number) => <li key={index}><span>{index + 1}</span>{item}</li>)}</ol>
                : <p>{t[41]}</p>}
            </article>
          </div>

          <p className="forecast-disclaimer">{assessment.uncertaintyNote || t[42]}</p>
          <button className="secondary-cta" onClick={() => navigate('/advisory')}>
            {t[43]} <span aria-hidden="true">→</span>
          </button>
        </section>
      )}
    </div>
  )
}
