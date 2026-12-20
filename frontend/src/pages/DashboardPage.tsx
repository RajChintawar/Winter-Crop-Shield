
import useSWR from 'swr'
import { AlertTriangle, CloudFog, Droplets, RefreshCw, Thermometer, Wind } from 'lucide-react'
import type { Navigate } from '../App'
import { StepEmpty } from '../components/StepEmpty'
import { RiskTimeline } from '../components/RiskTimeline'
import { useFarmFlow } from '../context/FarmFlowContext'
import type { Language } from '../context/FarmFlowContext'
import { api } from '../services/api'

const words = {
  English: {
    loading: 'Checking your local forecast…',
    kicker: 'STEP 2 · YOUR FIELD OUTLOOK',
    title: "Here's your winter forecast",
    checking: 'Checking your field',
    looking: 'We are looking at the next 48 hours for',
    refreshError: "We couldn't refresh part of your forecast.",
    refreshNote: 'Your saved risk view remains separate from AI diagnosis.',
    retry: 'Retry',
    tonight: "TONIGHT'S FIELD STATUS",
    high: 'Frost risk tonight: HIGH',
    medium: 'Frost risk tonight: MEDIUM',
    clear: 'All clear tonight',
    unavailable: 'Risk forecast unavailable',
    highAdvice: 'Action needed before temperatures drop overnight.',
    mediumAdvice: 'Stay alert and review your field before sunrise.',
    clearAdvice: 'No strong frost warning signs in the current forecast.',
    local: 'LOCAL FORECAST',
    weather: 'Weather where your crop grows',
    temperature: 'Temperature',
    air: 'Air temperature',
    humidity: 'Humidity',
    moisture: 'Moisture in the air',
    dew: 'Dew point',
    dewHelp: 'When moisture forms',
    wind: 'Wind',
    near: 'Near the field',
    noWeather: 'Weather readings are not available right now.',
    separate: 'TWO SEPARATE CROP RISKS',
    meaning: 'What the forecast may mean',
    frost: 'Frost risk',
    disease: 'Fungal disease-conducive risk',
    frostTemp: 'Cold overnight air and a clear, calm sky can increase frost risk.',
    frostOther: 'Some overnight weather conditions may put this crop at risk of frost.',
    frostClear: 'The current forecast does not show strong frost warning signs.',
    diseaseRisk: 'Cool, damp weather may favor fungal growth, but weather alone does not confirm disease.',
    diseaseClear: 'The current forecast does not show many conditions that favor fungal growth.',
    riskError: 'Risk could not be calculated.',
    serviceError: 'The weather service may be unavailable.',
    cold: 'COLD & FROST',
    leaf: 'LEAF-WETNESS CONDITIONS',
    forecastRisk: 'forecast risk',
    ahead: 'LOOK AHEAD',
    timeline: 'Risk over the next 48 hours',
    timelineHelp: 'Higher lines mean more forecast conditions to watch.',
    frostLegend: 'Frost',
    diseaseLegend: 'Fungal conditions',
    disclaimer: 'Forecast-based estimate, not physical field measurement. Weather conditions alone do not diagnose disease.',
    next: 'Next: check a leaf if you see anything unusual.',
    continue: 'Continue to leaf check',
    degrees: '°C',
    km: 'km/h',
  },
  Hindi: {
    loading: 'स्थानीय मौसम पूर्वानुमान देखा जा रहा है…',
    kicker: 'चरण 2 · आपके खेत का मौसम',
    title: 'आपके खेत का सर्दियों का पूर्वानुमान',
    checking: 'आपके खेत की जाँच हो रही है',
    looking: 'अगले 48 घंटों का पूर्वानुमान:',
    refreshError: 'पूर्वानुमान का कुछ हिस्सा अपडेट नहीं हो सका।',
    refreshNote: 'सहेजा गया जोखिम विवरण AI निदान से अलग है।',
    retry: 'फिर कोशिश करें',
    tonight: 'आज रात खेत की स्थिति',
    high: 'आज रात पाले का जोखिम: अधिक',
    medium: 'आज रात पाले का जोखिम: मध्यम',
    clear: 'आज रात कोई बड़ा जोखिम नहीं',
    unavailable: 'जोखिम पूर्वानुमान उपलब्ध नहीं',
    highAdvice: 'रात में तापमान गिरने से पहले कार्रवाई करें।',
    mediumAdvice: 'सतर्क रहें और सूर्योदय से पहले खेत देखें।',
    clearAdvice: 'मौजूदा पूर्वानुमान में पाले के स्पष्ट संकेत नहीं हैं।',
    local: 'स्थानीय पूर्वानुमान',
    weather: 'आपकी फसल के स्थान का मौसम',
    temperature: 'तापमान',
    air: 'हवा का तापमान',
    humidity: 'नमी',
    moisture: 'हवा में नमी',
    dew: 'ओसांक',
    dewHelp: 'नमी बनने का तापमान',
    wind: 'हवा',
    near: 'खेत के पास',
    noWeather: 'मौसम की जानकारी अभी उपलब्ध नहीं है।',
    separate: 'फसल के दो अलग जोखिम',
    meaning: 'पूर्वानुमान का क्या अर्थ हो सकता है',
    frost: 'पाले का जोखिम',
    disease: 'फफूंद रोग के अनुकूल मौसम का जोखिम',
    frostTemp: 'रात की ठंडी हवा और साफ, शांत आसमान पाले का जोखिम बढ़ा सकते हैं।',
    frostOther: 'रात की मौसम स्थितियाँ इस फसल में पाले का जोखिम बढ़ा सकती हैं।',
    frostClear: 'मौजूदा पूर्वानुमान में पाले के स्पष्ट संकेत नहीं हैं।',
    diseaseRisk: 'ठंडा और नम मौसम फफूंद के विकास को बढ़ावा दे सकता है, लेकिन केवल मौसम से रोग की पुष्टि नहीं होती।',
    diseaseClear: 'मौजूदा पूर्वानुमान में फफूंद के अनुकूल स्थितियाँ कम हैं।',
    riskError: 'जोखिम की गणना नहीं हो सकी।',
    serviceError: 'मौसम सेवा उपलब्ध नहीं हो सकती है।',
    cold: 'ठंड और पाला',
    leaf: 'पत्तियों में नमी की स्थितियाँ',
    forecastRisk: 'पूर्वानुमान जोखिम',
    ahead: 'आगे का पूर्वानुमान',
    timeline: 'अगले 48 घंटों का जोखिम',
    timelineHelp: 'ऊँची रेखाएँ अधिक ध्यान देने योग्य मौसम स्थितियाँ दिखाती हैं।',
    frostLegend: 'पाला',
    diseaseLegend: 'फफूंद अनुकूल स्थितियाँ',
    disclaimer: 'यह पूर्वानुमान पर आधारित अनुमान है, खेत में माप नहीं। केवल मौसम से रोग का निदान नहीं होता।',
    next: 'अगला: पत्तियों पर कुछ असामान्य दिखे तो जाँच करें।',
    continue: 'पत्ती की जाँच करें',
    degrees: '°C',
    km: 'किमी/घंटा',
  },
  Telugu: {
    loading: 'స్థానిక వాతావరణ అంచనా పరిశీలిస్తోంది…',
    kicker: 'దశ 2 · మీ పొలం వాతావరణం',
    title: 'మీ పొలం శీతాకాల వాతావరణ అంచనా',
    checking: 'మీ పొలాన్ని పరిశీలిస్తున్నాం',
    looking: 'తదుపరి 48 గంటల అంచనా:',
    refreshError: 'అంచనాలో కొంత భాగాన్ని నవీకరించలేకపోయాం.',
    refreshNote: 'సేవ్ చేసిన ప్రమాద వివరాలు AI నిర్ధారణకు వేరు.',
    retry: 'మళ్లీ ప్రయత్నించండి',
    tonight: 'ఈ రాత్రి పొలం పరిస్థితి',
    high: 'ఈ రాత్రి మంచు ప్రమాదం: ఎక్కువ',
    medium: 'ఈ రాత్రి మంచు ప్రమాదం: మధ్యస్థం',
    clear: 'ఈ రాత్రి పెద్ద ప్రమాద సూచనలు లేవు',
    unavailable: 'ప్రమాద అంచనా అందుబాటులో లేదు',
    highAdvice: 'రాత్రి ఉష్ణోగ్రత తగ్గకముందే చర్య తీసుకోండి.',
    mediumAdvice: 'సూర్యోదయానికి ముందు పొలాన్ని పరిశీలించండి.',
    clearAdvice: 'ప్రస్తుత అంచనాలో మంచుకు బలమైన సూచనలు లేవు.',
    local: 'స్థానిక వాతావరణ అంచనా',
    weather: 'మీ పంట ప్రాంతంలోని వాతావరణం',
    temperature: 'ఉష్ణోగ్రత',
    air: 'గాలి ఉష్ణోగ్రత',
    humidity: 'తేమ',
    moisture: 'గాలిలో తేమ',
    dew: 'మంచు బిందువు',
    dewHelp: 'తేమ ఏర్పడే ఉష్ణోగ్రత',
    wind: 'గాలి',
    near: 'పొలం సమీపంలో',
    noWeather: 'వాతావరణ వివరాలు అందుబాటులో లేవు.',
    separate: 'పంటకు రెండు వేర్వేరు ప్రమాదాలు',
    meaning: 'వాతావరణ అంచనా అర్థం ఏమిటి?',
    frost: 'మంచు ప్రమాదం',
    disease: 'శిలీంధ్ర వ్యాధికి అనుకూల వాతావరణ ప్రమాదం',
    frostTemp: 'రాత్రి చల్లని గాలి, నిర్మలమైన ఆకాశం మంచు ప్రమాదాన్ని పెంచవచ్చు.',
    frostOther: 'రాత్రి వాతావరణ పరిస్థితులు ఈ పంటకు మంచు ప్రమాదాన్ని కలిగించవచ్చు.',
    frostClear: 'ప్రస్తుత అంచనాలో మంచుకు బలమైన సూచనలు లేవు.',
    diseaseRisk: 'చల్లని, తేమగల వాతావరణం శిలీంధ్రాల పెరుగుదలకు అనుకూలం కావచ్చు. వాతావరణం మాత్రమే వ్యాధిని నిర్ధారించదు.',
    diseaseClear: 'శిలీంధ్రాల పెరుగుదలకు అనుకూల పరిస్థితులు తక్కువగా ఉన్నాయి.',
    riskError: 'ప్రమాదాన్ని లెక్కించలేకపోయాం.',
    serviceError: 'వాతావరణ సేవ అందుబాటులో లేకపోవచ్చు.',
    cold: 'చలి మరియు మంచు',
    leaf: 'ఆకుల తేమ పరిస్థితులు',
    forecastRisk: 'అంచనా ప్రమాదం',
    ahead: 'ముందస్తు అంచనా',
    timeline: 'తదుపరి 48 గంటల ప్రమాదం',
    timelineHelp: 'ఎత్తైన గీతలు గమనించాల్సిన వాతావరణ పరిస్థితులను సూచిస్తాయి.',
    frostLegend: 'మంచు',
    diseaseLegend: 'శిలీంధ్ర పరిస్థితులు',
    disclaimer: 'ఇది వాతావరణ అంచనా మాత్రమే; పొలంలో కొలిచినది కాదు. వాతావరణం మాత్రమే వ్యాధిని నిర్ధారించదు.',
    next: 'తదుపరి: ఆకులో అసాధారణ మార్పు కనిపిస్తే పరిశీలించండి.',
    continue: 'ఆకును తనిఖీ చేయండి',
    degrees: '°C',
    km: 'కి.మీ/గం',
  },
  Marathi: {
    loading: 'स्थानिक हवामान अंदाज तपासत आहोत…',
    kicker: 'टप्पा 2 · तुमच्या शेताचा अंदाज',
    title: 'तुमच्या शेताचा हिवाळी हवामान अंदाज',
    checking: 'तुमच्या शेताची तपासणी सुरू आहे',
    looking: 'पुढील 48 तासांचा अंदाज:',
    refreshError: 'अंदाजाचा काही भाग अपडेट करता आला नाही.',
    refreshNote: 'जतन केलेली जोखीम माहिती AI निदानापेक्षा वेगळी आहे.',
    retry: 'पुन्हा प्रयत्न करा',
    tonight: 'आज रात्री शेताची स्थिती',
    high: 'आज रात्री दंवाचा धोका: जास्त',
    medium: 'आज रात्री दंवाचा धोका: मध्यम',
    clear: 'आज रात्री मोठा धोका नाही',
    unavailable: 'जोखीम अंदाज उपलब्ध नाही',
    highAdvice: 'रात्री तापमान कमी होण्यापूर्वी उपाय करा.',
    mediumAdvice: 'सूर्योदयापूर्वी शेत तपासा.',
    clearAdvice: 'सध्याच्या अंदाजात दंवाची ठळक चिन्हे नाहीत.',
    local: 'स्थानिक हवामान अंदाज',
    weather: 'तुमच्या पिकाच्या ठिकाणचे हवामान',
    temperature: 'तापमान',
    air: 'हवेचे तापमान',
    humidity: 'आर्द्रता',
    moisture: 'हवेतील ओलावा',
    dew: 'दवबिंदू',
    dewHelp: 'ओलावा तयार होण्याचे तापमान',
    wind: 'वारा',
    near: 'शेताजवळ',
    noWeather: 'हवामानाची माहिती सध्या उपलब्ध नाही.',
    separate: 'पिकासाठी दोन वेगवेगळे धोके',
    meaning: 'अंदाजाचा अर्थ काय असू शकतो',
    frost: 'दंवाचा धोका',
    disease: 'बुरशीजन्य रोगास अनुकूल हवामानाचा धोका',
    frostTemp: 'रात्रीची थंड हवा आणि निरभ्र आकाश दंवाचा धोका वाढवू शकते.',
    frostOther: 'रात्रीच्या हवामानामुळे पिकाला दंवाचा धोका असू शकतो.',
    frostClear: 'सध्याच्या अंदाजात दंवाची ठळक चिन्हे नाहीत.',
    diseaseRisk: 'थंड आणि दमट हवामान बुरशीच्या वाढीस अनुकूल असू शकते; मात्र केवळ हवामानावरून रोग निश्चित होत नाही.',
    diseaseClear: 'बुरशीच्या वाढीस अनुकूल परिस्थिती कमी आहे.',
    riskError: 'जोखीम मोजता आली नाही.',
    serviceError: 'हवामान सेवा उपलब्ध नसण्याची शक्यता आहे.',
    cold: 'थंडी आणि दंव',
    leaf: 'पानांवरील ओलाव्याची स्थिती',
    forecastRisk: 'अंदाजित जोखीम',
    ahead: 'पुढील अंदाज',
    timeline: 'पुढील 48 तासांतील जोखीम',
    timelineHelp: 'उंच रेषा लक्ष देण्यासारख्या हवामान परिस्थिती दर्शवतात.',
    frostLegend: 'दंव',
    diseaseLegend: 'बुरशीस अनुकूल परिस्थिती',
    disclaimer: 'हा हवामान अंदाजावर आधारित अंदाज आहे, प्रत्यक्ष मोजमाप नाही. केवळ हवामानावरून रोगाचे निदान होत नाही.',
    next: 'पुढे: पानावर काही असामान्य दिसल्यास तपासणी करा.',
    continue: 'पानाची तपासणी करा',
    degrees: '°C',
    km: 'कि.मी./तास',
  },
}

function MetricCard({ icon: Icon, label, value, note }: {
  icon: typeof Thermometer
  label: string
  value: string
  note: string
}) {
  return (
    <article className="weather-metric">
      <span className="weather-metric-icon"><Icon size={21} /></span>
      <span className="weather-metric-label">{label}</span>
      <strong>{value}</strong>
      <small>{note}</small>
    </article>
  )
}

function LoadingDashboard({ label }: { label: string }) {
  return (
    <div className="dashboard-skeleton" aria-label={label} aria-busy="true">
      <span /><span /><span /><span /><span />
      <small>{label}</small>
    </div>
  )
}

export function DashboardPage({ navigate }: { navigate: Navigate }) {
  const { farm, language } = useFarmFlow()
  const t = words[language]

  const farmKey = farm ? farm.id : null

  const weatherQuery = useSWR(
    farm ? ['weather', farm.latitude, farm.longitude] : null,
    ([, lat, lon]) => api.getWeather(lat, lon),
    { revalidateOnFocus: false },
  )

  const riskQuery = useSWR(
    farmKey ? ['risk', farmKey] : null,
    ([, id]) => api.getRisk(id),
    { revalidateOnFocus: false },
  )

  if (!farm) return <StepEmpty navigate={navigate} />

  if (weatherQuery.isLoading || riskQuery.isLoading) {
    return (
      <div className="step-page">
        <div className="step-intro">
          <span className="step-kicker">{t.kicker}</span>
          <h1>{t.checking}</h1>
          <p>{t.looking} {farm.name}.</p>
        </div>
        <LoadingDashboard label={t.loading} />
      </div>
    )
  }

  const weather = weatherQuery.data
  const risk = riskQuery.data
  const hourly = weather?.hourly ?? []
  const now = new Date()
  const current = hourly.find((hour: { time: string }) => new Date(hour.time) >= now) ?? hourly[0]

  const frost = risk?.frostRisk
  const disease = risk?.diseaseConduciveRisk
  const frostHigh = frost?.level === 'HIGH'
  const frostMedium = frost?.level === 'MEDIUM'
  const errorMessage = weatherQuery.error || riskQuery.error

  const frostReason = (factors: string[] = []) => {
    if (factors.some((factor) => factor.includes('temperature'))) return t.frostTemp
    if (factors.length) return t.frostOther
    return t.frostClear
  }

  const diseaseReason = (factors: string[] = []) =>
    factors.length ? t.diseaseRisk : t.diseaseClear

  return (
    <div className="step-page dashboard-page">
      <div className="step-intro dashboard-intro">
        <span className="step-kicker">{t.kicker}</span>
        <h1>{t.title}</h1>
        <p>{farm.name} · {farm.crop} · {farm.acreage} acres</p>
      </div>

      {errorMessage && (
        <div className="inline-error" role="alert">
          <AlertTriangle size={19} />
          <div>
            <strong>{t.refreshError}</strong>
            <span>{t.refreshNote}</span>
          </div>
          <button onClick={() => { void weatherQuery.mutate(); void riskQuery.mutate() }}>
            <RefreshCw size={16} /> {t.retry}
          </button>
        </div>
      )}

      <section className={`risk-status-banner ${frostHigh ? 'urgent' : frostMedium ? 'watch' : 'clear'}`} aria-live="polite">
        <span className="status-icon">
          {frostHigh ? <AlertTriangle size={25} /> : <CloudFog size={25} />}
        </span>
        <div>
          <span className="status-eyebrow">{t.tonight}</span>
          <h2>
            {frostHigh ? t.high : frostMedium ? t.medium : risk ? t.clear : t.unavailable}
          </h2>
          <p>
            {frostHigh ? t.highAdvice : frostMedium ? t.mediumAdvice : t.clearAdvice}
          </p>
        </div>
        <span className="status-level">{frost?.level ?? '—'}</span>
      </section>

      <section className="weather-section" aria-labelledby="weather-heading">
        <div className="section-title-row">
          <div>
            <span className="step-kicker">{t.local}</span>
            <h2 id="weather-heading">{t.weather}</h2>
          </div>
          <span className="weather-source">{weather?.source ?? t.weather}</span>
        </div>

        {weatherQuery.isLoading ? (
          <div className="metric-skeleton" aria-hidden="true"><span /><span /><span /><span /></div>
        ) : current ? (
          <div className="weather-metrics-grid">
            <MetricCard icon={Thermometer} label={t.temperature} value={`${Math.round(current.temperature_2m)}${t.degrees}`} note={t.air} />
            <MetricCard icon={Droplets} label={t.humidity} value={`${current.relative_humidity_2m}%`} note={t.moisture} />
            <MetricCard icon={CloudFog} label={t.dew} value={`${Math.round(current.dew_point_2m)}${t.degrees}`} note={t.dewHelp} />
            <MetricCard icon={Wind} label={t.wind} value={`${Math.round(current.wind_speed_10m)} ${t.km}`} note={t.near} />
          </div>
        ) : (
          <div className="empty-inline">{t.noWeather}</div>
        )}
      </section>

      <section className="risk-summary-section" aria-labelledby="risk-heading">
        <div className="section-title-row">
          <div>
            <span className="step-kicker">{t.separate}</span>
            <h2 id="risk-heading">{t.meaning}</h2>
          </div>
        </div>

        {riskQuery.isLoading ? (
          <div className="risk-skeletons"><span /><span /></div>
        ) : risk ? (
          <div className="separate-risk-grid">
            <RiskCard
              title={t.frost}
              kind="frost"
              level={frost?.level ?? 'LOW'}
              score={frost?.score ?? 0}
              text={frostReason(frost?.factors)}
              t={t}
            />
            <RiskCard
              title={t.disease}
              kind="disease"
              level={disease?.level ?? 'LOW'}
              score={disease?.score ?? 0}
              text={diseaseReason(disease?.factors)}
              t={t}
            />
          </div>
        ) : (
          <div className="inline-error" role="alert">
            <AlertTriangle size={19} />
            <div>
              <strong>{t.riskError}</strong>
              <span>{t.serviceError}</span>
            </div>
            <button onClick={() => void riskQuery.mutate()}>
              <RefreshCw size={16} /> {t.retry}
            </button>
          </div>
        )}
      </section>

      {risk?.timeline?.length > 0 && (
        <section className="timeline-panel" aria-labelledby="timeline-heading">
          <div className="section-title-row timeline-heading-row">
            <div>
              <span className="step-kicker">{t.ahead}</span>
              <h2 id="timeline-heading">{t.timeline}</h2>
              <p>{t.timelineHelp}</p>
            </div>
            <div className="timeline-legend">
              <span><i className="legend-frost" /> {t.frostLegend}</span>
              <span><i className="legend-disease" /> {t.diseaseLegend}</span>
            </div>
          </div>
          <RiskTimeline data={risk.timeline} />
        </section>
      )}

      <p className="forecast-disclaimer">{t.disclaimer}</p>

      <div className="step-next-row">
        <span>{t.next}</span>
        <button className="primary-cta" onClick={() => navigate('/diagnose')}>
          {t.continue} <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  )
}

function RiskCard({ title, kind, level, score, text, t }: {
  title: string
  kind: 'frost' | 'disease'
  level: string
  score: number
  text: string
  t: typeof words.English
}) {
  return (
    <article className={`separate-risk-card ${kind}`}>
      <div className="risk-card-topline">
        <span className="risk-card-eyebrow">{kind === 'frost' ? t.cold : t.leaf}</span>
        <span className={`risk-badge ${level.toLowerCase()}`}>{level}</span>
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      <div className="risk-score-line">
        <strong>{score}<small> / 100</small></strong>
        <span>{t.forecastRisk}</span>
      </div>
      <div className="risk-progress" aria-label={`${title} estimate: ${score} percent`}>
        <span style={{ width: `${score}%` }} />
      </div>
    </article>
  )
}
