
import { useState } from 'react'
import useSWR from 'swr'
import { Bell, Check, LoaderCircle, RefreshCw, Send, ShieldAlert } from 'lucide-react'
import type { Navigate } from '../App'
import { StepEmpty } from '../components/StepEmpty'
import { useFarmFlow } from '../context/FarmFlowContext'
import type { Language } from '../context/FarmFlowContext'
import { api } from '../services/api'

const translations = {
  English: {
    kicker: 'STEP 5 · ALERTS & HISTORY',
    heading: 'Your farm alerts',
    updates: 'Updates for',
    tryAlert: 'Try an alert',
    testDescription: 'Send a test notification to check your farm alert setup.',
    sending: 'Sending…',
    sendNow: 'Send Test Alert Now',
    sentNotice: 'Test alert sent. Check this list for its delivery status.',
    confirmation: 'Check',
    confirmEnd: 'and confirm your email subscription to receive external alerts.',
    mock: 'Mock mode is active. Alerts appear here only; no SMS or email was sent.',
    externalError: 'External alerts could not be enabled.',
    externalInfo: 'In-app alert history remains available.',
    sendError: 'Could not send your test alert.',
    tryAgain: 'Try again',
    notifications: 'YOUR NOTIFICATIONS',
    history: 'Recent history',
    alert: 'alert',
    alerts: 'alerts',
    loading: 'Loading alert history…',
    historyError: 'Alert history is not available right now.',
    connection: 'Please check your connection and try again.',
    retry: 'Retry',
    farmUpdate: 'Farm update',
    statusSent: 'Sent',
    inApp: 'In-app',
    recorded: 'Recorded',
    empty: 'No alerts yet',
    emptyDescription: 'Your forecast warnings and test notifications will appear here.',
    sendTest: 'Send a test alert',
    disclaimer: 'A notification shares forecast guidance, not a field diagnosis. Ask a local agriculture expert if you are unsure.',
    complete: 'Your five-step farm check is complete.',
    back: 'Back to risk summary',
  },
  Hindi: {
    kicker: 'चरण 5 · अलर्ट और इतिहास',
    heading: 'आपके खेत के अलर्ट',
    updates: 'अपडेट:',
    tryAlert: 'अलर्ट का परीक्षण करें',
    testDescription: 'अपने खेत के अलर्ट की जाँच के लिए एक परीक्षण सूचना भेजें।',
    sending: 'भेजा जा रहा है…',
    sendNow: 'अभी परीक्षण अलर्ट भेजें',
    sentNotice: 'परीक्षण अलर्ट भेज दिया गया। उसकी स्थिति यहाँ देखें।',
    confirmation: 'बाहरी अलर्ट पाने के लिए',
    confirmEnd: 'पर जाकर अपनी ईमेल सदस्यता की पुष्टि करें।',
    mock: 'डेमो मोड सक्रिय है। अलर्ट केवल यहाँ दिखाई देंगे; कोई SMS या ईमेल नहीं भेजा गया।',
    externalError: 'बाहरी अलर्ट चालू नहीं हो सके।',
    externalInfo: 'ऐप के अंदर अलर्ट इतिहास उपलब्ध रहेगा।',
    sendError: 'परीक्षण अलर्ट नहीं भेजा जा सका।',
    tryAgain: 'फिर कोशिश करें',
    notifications: 'आपकी सूचनाएँ',
    history: 'हाल की सूचनाएँ',
    alert: 'अलर्ट',
    alerts: 'अलर्ट',
    loading: 'अलर्ट इतिहास लोड हो रहा है…',
    historyError: 'अभी अलर्ट इतिहास उपलब्ध नहीं है।',
    connection: 'कृपया इंटरनेट कनेक्शन जाँचें और फिर कोशिश करें।',
    retry: 'फिर कोशिश करें',
    farmUpdate: 'खेत का अपडेट',
    statusSent: 'भेजा गया',
    inApp: 'ऐप में',
    recorded: 'दर्ज किया गया',
    empty: 'अभी कोई अलर्ट नहीं',
    emptyDescription: 'मौसम की चेतावनियाँ और परीक्षण सूचनाएँ यहाँ दिखाई देंगी।',
    sendTest: 'परीक्षण अलर्ट भेजें',
    disclaimer: 'सूचना मौसम संबंधी सलाह देती है, खेत का निदान नहीं। संदेह होने पर स्थानीय कृषि विशेषज्ञ से पूछें।',
    complete: 'आपके खेत की पाँच चरणों वाली जाँच पूरी हुई।',
    back: 'जोखिम सारांश पर वापस जाएँ',
  },
  Telugu: {
    kicker: 'దశ 5 · అలర్ట్‌లు మరియు చరిత్ర',
    heading: 'మీ పొలం అలర్ట్‌లు',
    updates: 'నవీకరణలు:',
    tryAlert: 'అలర్ట్‌ను పరీక్షించండి',
    testDescription: 'మీ పొలం అలర్ట్ వ్యవస్థను పరీక్షించడానికి ఒక నోటిఫికేషన్ పంపండి.',
    sending: 'పంపుతోంది…',
    sendNow: 'ఇప్పుడే పరీక్ష అలర్ట్ పంపండి',
    sentNotice: 'పరీక్ష అలర్ట్ పంపబడింది. దాని స్థితిని ఇక్కడ చూడండి.',
    confirmation: 'బాహ్య అలర్ట్‌ల కోసం',
    confirmEnd: 'మీ ఇమెయిల్ సభ్యత్వాన్ని నిర్ధారించండి.',
    mock: 'మాక్ మోడ్ సక్రియంగా ఉంది. అలర్ట్‌లు ఇక్కడ మాత్రమే కనిపిస్తాయి; SMS లేదా ఇమెయిల్ పంపబడలేదు.',
    externalError: 'బాహ్య అలర్ట్‌లను ప్రారంభించలేకపోయాము.',
    externalInfo: 'యాప్‌లోని అలర్ట్ చరిత్ర అందుబాటులో ఉంటుంది.',
    sendError: 'పరీక్ష అలర్ట్ పంపలేకపోయాము.',
    tryAgain: 'మళ్లీ ప్రయత్నించండి',
    notifications: 'మీ నోటిఫికేషన్‌లు',
    history: 'ఇటీవలి చరిత్ర',
    alert: 'అలర్ట్',
    alerts: 'అలర్ట్‌లు',
    loading: 'అలర్ట్ చరిత్ర లోడ్ అవుతోంది…',
    historyError: 'ప్రస్తుతం అలర్ట్ చరిత్ర అందుబాటులో లేదు.',
    connection: 'మీ ఇంటర్నెట్ కనెక్షన్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
    retry: 'మళ్లీ ప్రయత్నించండి',
    farmUpdate: 'పొలం నవీకరణ',
    statusSent: 'పంపబడింది',
    inApp: 'యాప్‌లో',
    recorded: 'నమోదైంది',
    empty: 'ఇంకా అలర్ట్‌లు లేవు',
    emptyDescription: 'వాతావరణ హెచ్చరికలు మరియు పరీక్ష నోటిఫికేషన్‌లు ఇక్కడ కనిపిస్తాయి.',
    sendTest: 'పరీక్ష అలర్ట్ పంపండి',
    disclaimer: 'నోటిఫికేషన్ వాతావరణ సూచనను అందిస్తుంది, పంట నిర్ధారణను కాదు. సందేహం ఉంటే స్థానిక వ్యవసాయ నిపుణుడిని సంప్రదించండి.',
    complete: 'మీ పొలం ఐదు దశల తనిఖీ పూర్తయింది.',
    back: 'ప్రమాద సారాంశానికి తిరిగి వెళ్లండి',
  },
  Marathi: {
    kicker: 'टप्पा 5 · अलर्ट आणि इतिहास',
    heading: 'तुमच्या शेतातील अलर्ट',
    updates: 'अपडेट:',
    tryAlert: 'अलर्टची चाचणी घ्या',
    testDescription: 'तुमच्या शेतातील अलर्ट व्यवस्था तपासण्यासाठी चाचणी सूचना पाठवा.',
    sending: 'पाठवत आहे…',
    sendNow: 'आत्ताच चाचणी अलर्ट पाठवा',
    sentNotice: 'चाचणी अलर्ट पाठवला आहे. त्याची स्थिती येथे तपासा.',
    confirmation: 'बाह्य अलर्ट मिळवण्यासाठी',
    confirmEnd: 'तुमच्या ईमेल सदस्यत्वाची पुष्टी करा.',
    mock: 'मॉक मोड सुरू आहे. अलर्ट फक्त येथे दिसतील; SMS किंवा ईमेल पाठवलेले नाही.',
    externalError: 'बाह्य अलर्ट सुरू करता आले नाहीत.',
    externalInfo: 'अॅपमधील अलर्ट इतिहास उपलब्ध राहील.',
    sendError: 'चाचणी अलर्ट पाठवता आला नाही.',
    tryAgain: 'पुन्हा प्रयत्न करा',
    notifications: 'तुमच्या सूचना',
    history: 'अलीकडील इतिहास',
    alert: 'अलर्ट',
    alerts: 'अलर्ट',
    loading: 'अलर्ट इतिहास लोड होत आहे…',
    historyError: 'सध्या अलर्ट इतिहास उपलब्ध नाही.',
    connection: 'कृपया इंटरनेट कनेक्शन तपासा आणि पुन्हा प्रयत्न करा.',
    retry: 'पुन्हा प्रयत्न करा',
    farmUpdate: 'शेत अपडेट',
    statusSent: 'पाठवले',
    inApp: 'अॅपमध्ये',
    recorded: 'नोंदवले',
    empty: 'अद्याप कोणतेही अलर्ट नाहीत',
    emptyDescription: 'हवामानाच्या सूचना आणि चाचणी संदेश येथे दिसतील.',
    sendTest: 'चाचणी अलर्ट पाठवा',
    disclaimer: 'सूचना हवामानविषयक मार्गदर्शन देते, पिकाचे निदान नाही. शंका असल्यास स्थानिक कृषी तज्ज्ञांचा सल्ला घ्या.',
    complete: 'तुमच्या शेताची पाच टप्प्यांची तपासणी पूर्ण झाली.',
    back: 'जोखीम सारांशाकडे परत जा',
  },
} satisfies Record<Language, Record<string, string>>

function deliveryLabel(channel: string, t: typeof translations.English) {
  if (channel === 'sns-topic') return { label: 'SNS', className: 'sns' }
  if (channel === 'email') return { label: 'Email', className: 'email' }
  return { label: t.inApp, className: 'in-app' }
}

export function AlertsPage({ navigate }: { navigate: Navigate }) {
  const { farmer, farm, language } = useFarmFlow()
  const t = translations[language]

  const [isSending, setIsSending] = useState(false)
  const [notice, setNotice] = useState('')
  const [actionError, setActionError] = useState('')

  const { data, error, isLoading, mutate } = useSWR(
    farmer ? ['alerts', farmer.id] : null,
    ([, id]) => api.getAlerts(id),
    { revalidateOnFocus: false },
  )

  if (!farmer || !farm) return <StepEmpty navigate={navigate} />

  const sendTest = async () => {
    setIsSending(true)
    setNotice('')
    setActionError('')

    try {
      await api.triggerTestAlert({
        farmerId: farmer.id,
        message: `Winter Crop Shield test alert for ${farm.name}`,
      })

      await mutate()
      setNotice(t.sentNotice)
      window.setTimeout(() => setNotice(''), 5000)
    } catch (requestError) {
      setActionError(
        requestError instanceof Error
          ? requestError.message
          : t.sendError,
      )
    } finally {
      setIsSending(false)
    }
  }

  const alerts = data?.alerts ?? []

  return (
    <div className="step-page alerts-page">
      <div className="step-intro">
        <span className="step-kicker">{t.kicker}</span>
        <h1>{t.heading}</h1>
        <p>{t.updates} {farm.name} · {farmer.name}</p>
      </div>

      <section className="test-alert-card">
        <span className="test-alert-icon"><Bell size={23} /></span>
        <div>
          <h2>{t.tryAlert}</h2>
          <p>{t.testDescription}</p>
        </div>
        <button
          className="test-alert-button"
          onClick={() => void sendTest()}
          disabled={isSending}
        >
          {isSending
            ? <><LoaderCircle size={18} className="spinning" />{t.sending}</>
            : <><Send size={18} />{t.sendNow}</>}
        </button>
      </section>

      {farmer.receiveAlerts && farmer.alertSubscription === 'confirmation-required' && (
        <div className="mode-note">
          <Bell size={18} />
          <span>{t.confirmation} {farmer.contact} {t.confirmEnd}</span>
        </div>
      )}

      {farmer.receiveAlerts && farmer.alertSubscription === 'in-app-only' && (
        <div className="mode-note">
          <Bell size={18} />
          <span>{t.mock}</span>
        </div>
      )}

      {farmer.receiveAlerts && farmer.alertSubscription === 'subscription-unavailable' && (
        <div className="inline-error" role="status">
          <Bell size={18} />
          <div>
            <strong>{t.externalError}</strong>
            <span>{t.externalInfo}</span>
          </div>
        </div>
      )}

      {notice && (
        <div className="success-toast" role="status">
          <Check size={18} />{notice}
        </div>
      )}

      {actionError && (
        <div className="inline-error" role="alert">
          <ShieldAlert size={19} />
          <div>
            <strong>{t.sendError}</strong>
            <span>{actionError}</span>
          </div>
          <button onClick={() => void sendTest()} disabled={isSending}>
            {t.tryAgain}
          </button>
        </div>
      )}

      <section className="alert-history-section" aria-labelledby="alerts-heading">
        <div className="section-title-row">
          <div>
            <span className="step-kicker">{t.notifications}</span>
            <h2 id="alerts-heading">{t.history}</h2>
          </div>
          <span className="history-count">
            {alerts.length} {alerts.length === 1 ? t.alert : t.alerts}
          </span>
        </div>

        {isLoading ? (
          <div className="page-loading" role="status">
            <LoaderCircle className="spinning" size={20} />
            <p>{t.loading}</p>
          </div>
        ) : error ? (
          <div className="inline-error" role="alert">
            <ShieldAlert size={19} />
            <div>
              <strong>{t.historyError}</strong>
              <span>{t.connection}</span>
            </div>
            <button onClick={() => void mutate()}>
              <RefreshCw size={16} />{t.retry}
            </button>
          </div>
        ) : alerts.length ? (
          <ol className="alert-timeline">
            {alerts.map((alert: any) => {
              const delivery = deliveryLabel(alert.channel, t)

              return (
                <li className="alert-history-row" key={alert.id}>
                  <span className={`alert-history-icon ${alert.title?.toLowerCase().includes('frost') ? 'frost' : 'general'}`}>
                    <Bell size={18} />
                  </span>

                  <div className="alert-history-copy">
                    <div className="alert-title-line">
                      <h3>{alert.title || t.farmUpdate}</h3>
                      <span className={`delivery-badge ${delivery.className}`}>
                        {delivery.label}
                      </span>
                    </div>

                    <p>{alert.message}</p>
                    <time dateTime={alert.createdAt}>
                      {new Date(alert.createdAt).toLocaleString()}
                    </time>
                  </div>

                  <span className="delivery-status">
                    <Check size={15} />
                    {alert.status === 'sent'
                      ? t.statusSent
                      : alert.status === 'in-app'
                        ? t.inApp
                        : t.recorded}
                  </span>
                </li>
              )
            })}
          </ol>
        ) : (
          <div className="alerts-empty">
            <span><Bell size={24} /></span>
            <h3>{t.empty}</h3>
            <p>{t.emptyDescription}</p>
            <button className="secondary-cta" onClick={() => void sendTest()}>
              {t.sendTest}
            </button>
          </div>
        )}
      </section>

      <p className="forecast-disclaimer">{t.disclaimer}</p>

      <div className="step-next-row">
        <span>{t.complete}</span>
        <button className="secondary-cta" onClick={() => navigate('/dashboard')}>
          {t.back}
        </button>
      </div>
    </div>
  )
}
