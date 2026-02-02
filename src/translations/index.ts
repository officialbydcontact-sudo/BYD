export type Locale =
  | 'en'
  | 'de'
  | 'en-SG'
  | 'es'
  | 'fr'
  | 'pt'
  | 'ru'
  | 'it'
  | 'ja'
  | 'zh-TW'
  | 'zh-CN'
  | 'ko'
  | 'zh-HK'

export interface Translations {
  // App
  appTitle: string
  appSubtitle: string
  footer: string

  // Form intro
  formIntro: string
  requiredNote: string

  // Sections
  personalInfo: string
  eligibility: string
  vehiclePreferences: string
  termsConditions: string
  consentConfirmation: string

  // Personal
  fullName: string
  fullNamePlaceholder: string
  email: string
  emailPlaceholder: string
  phone: string
  phonePlaceholder: string
  dateOfBirth: string
  dateOfBirthPlaceholder: string
  address: string
  addressPlaceholder: string
  preferredContact: string
  selectOne: string
  emailOption: string
  phoneOption: string
  bothOption: string

  // Eligibility
  residentQuestion: string
  adultQuestion: string
  previousPromotions: string
  yes: string
  no: string

  // Vehicle
  whichModel: string
  otherSpecify: string
  modelPlaceholder: string
  ownCar: string
  whyWin: string
  whyWinPlaceholder: string
  vehicleAtto3: string
  vehicleTang: string
  vehicleDolphin: string
  vehicleYuanPro: string
  vehicleOther: string

  // Terms
  termsParagraph: string
  termsCheckbox: string

  // Consent
  marketingConsent: string
  confirmAccurate: string

  // Submit
  requiredFieldsNote: string
  submitButton: string
  submitting: string
  submitError: string

  // Success modal
  successTitle: string
  successMessage: string
  close: string
}

const en: Translations = {
  appTitle: 'BYD Giveaway Car',
  appSubtitle: 'Enter for a chance to win a BYD vehicle',
  footer: '© BYD Giveaway. All entries subject to official rules.',
  formIntro: 'Thank you for entering the BYD Giveaway Car contest! Please fill out the form below.',
  requiredNote: 'All fields marked with * are required.',
  personalInfo: 'Personal Information',
  eligibility: 'Eligibility',
  vehiclePreferences: 'Vehicle Preferences',
  termsConditions: 'Terms & Conditions',
  consentConfirmation: 'Consent & Confirmation',
  fullName: 'Full Name',
  fullNamePlaceholder: 'First Name, Last Name',
  email: 'Email Address',
  emailPlaceholder: 'Your primary email',
  phone: 'Phone Number',
  phonePlaceholder: 'Valid contact number',
  dateOfBirth: 'Date of Birth',
  dateOfBirthPlaceholder: 'MM/DD/YYYY',
  address: 'Residential Address',
  addressPlaceholder: 'Street, City, State, Zip Code',
  preferredContact: 'Preferred Method of Contact',
  selectOne: 'Select one',
  emailOption: 'Email',
  phoneOption: 'Phone',
  bothOption: 'Both',
  residentQuestion: 'Are you a resident of {country}?',
  adultQuestion: 'Are you at least 18 years old?',
  previousPromotions: 'Have you participated in any previous BYD promotions?',
  yes: 'Yes',
  no: 'No',
  whichModel: 'Which BYD model are you interested in?',
  otherSpecify: 'Other (please specify)',
  modelPlaceholder: 'Model name',
  ownCar: 'Do you currently own a car?',
  whyWin: 'Why do you want to win a BYD vehicle? (up to 300 characters)',
  whyWinPlaceholder: 'Brief description',
  vehicleAtto3: 'BYD Atto 3',
  vehicleTang: 'BYD Tang',
  vehicleDolphin: 'BYD Dolphin',
  vehicleYuanPro: 'BYD Yuan Pro',
  vehicleOther: 'Other',
  termsParagraph:
    'By submitting this form, you confirm that you have read and agree to the official BYD Giveaway Terms and Conditions, that all provided information is correct, and that if selected you agree to be contacted to arrange prize delivery and promotional activities.',
  termsCheckbox: 'I have read and agree to the official BYD Giveaway Terms and Conditions. *',
  marketingConsent: 'Do you consent to receive marketing communications from BYD?',
  confirmAccurate: 'I confirm that the information provided is accurate.',
  requiredFieldsNote: '* Required fields. Your data is submitted securely.',
  submitButton: 'Submit Your Entry',
  submitting: 'Submitting…',
  submitError: 'Something went wrong. Please try again or contact support.',
  successTitle: 'Thank you for entering!',
  successMessage:
    'Your submission has been received. We will review your entry and reach out to you via email within 24–48 hours. Be sure to check your inbox (and spam folder, just in case!) for further instructions.',
  close: 'Close',
}

const de: Translations = {
  ...en,
  appTitle: 'BYD Verlosung Auto',
  appSubtitle: 'Nehmen Sie an der Verlosung eines BYD Fahrzeugs teil',
  footer: '© BYD Verlosung. Alle Teilnahmen unterliegen den offiziellen Regeln.',
  formIntro: 'Vielen Dank für Ihre Teilnahme am BYD Verlosungs-Wettbewerb! Bitte füllen Sie das Formular aus.',
  requiredNote: 'Alle mit * markierten Felder sind Pflichtfelder.',
  personalInfo: 'Persönliche Angaben',
  eligibility: 'Teilnahmevoraussetzungen',
  vehiclePreferences: 'Fahrzeugpräferenzen',
  termsConditions: 'AGB',
  consentConfirmation: 'Einwilligung & Bestätigung',
  fullName: 'Vollständiger Name',
  fullNamePlaceholder: 'Vorname, Nachname',
  email: 'E-Mail-Adresse',
  emailPlaceholder: 'Ihre primäre E-Mail',
  phone: 'Telefonnummer',
  phonePlaceholder: 'Gültige Kontaktnummer',
  dateOfBirth: 'Geburtsdatum',
  dateOfBirthPlaceholder: 'TT/MM/JJJJ',
  address: 'Wohnadresse',
  addressPlaceholder: 'Straße, Stadt, Bundesland, PLZ',
  preferredContact: 'Bevorzugte Kontaktmethode',
  selectOne: 'Bitte wählen',
  emailOption: 'E-Mail',
  phoneOption: 'Telefon',
  bothOption: 'Beides',
  residentQuestion: 'Sind Sie in {country} wohnhaft?',
  adultQuestion: 'Sind Sie mindestens 18 Jahre alt?',
  previousPromotions: 'Haben Sie bereits an BYD-Aktionen teilgenommen?',
  yes: 'Ja',
  no: 'Nein',
  whichModel: 'Für welches BYD-Modell interessieren Sie sich?',
  otherSpecify: 'Sonstiges (bitte angeben)',
  modelPlaceholder: 'Modellname',
  ownCar: 'Besitzen Sie derzeit ein Auto?',
  whyWin: 'Warum möchten Sie ein BYD-Fahrzeug gewinnen? (max. 300 Zeichen)',
  whyWinPlaceholder: 'Kurze Beschreibung',
  vehicleAtto3: 'BYD Atto 3',
  vehicleTang: 'BYD Tang',
  vehicleDolphin: 'BYD Dolphin',
  vehicleYuanPro: 'BYD Yuan Pro',
  vehicleOther: 'Sonstiges',
  termsParagraph:
    'Mit dem Absenden bestätigen Sie, dass Sie die offiziellen BYD Verlosungs-AGB gelesen und akzeptiert haben, alle Angaben der Wahrheit entsprechen und Sie bei Auswahl zur Kontaktaufnahme für die Preisübergabe und Werbemaßnahmen einverstanden sind.',
  termsCheckbox: 'Ich habe die offiziellen BYD Verlosungs-AGB gelesen und akzeptiert. *',
  marketingConsent: 'Einwilligung in Marketing-Kommunikation von BYD?',
  confirmAccurate: 'Ich bestätige, dass die Angaben korrekt sind.',
  requiredFieldsNote: '* Pflichtfelder. Ihre Daten werden sicher übermittelt.',
  submitButton: 'Teilnahme absenden',
  submitting: 'Wird gesendet…',
  submitError: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder kontaktieren Sie den Support.',
  successTitle: 'Vielen Dank für Ihre Teilnahme!',
  successMessage:
    'Ihre Anmeldung ist bei uns eingegangen. Wir prüfen Ihren Eintrag und melden uns innerhalb von 24–48 Stunden per E-Mail. Bitte prüfen Sie auch Ihren Spam-Ordner.',
  close: 'Schließen',
}

const es: Translations = {
  ...en,
  appTitle: 'Sorteo BYD Coche',
  appSubtitle: 'Participa para ganar un vehículo BYD',
  footer: '© Sorteo BYD. Todas las participaciones sujetas a las bases oficiales.',
  formIntro: '¡Gracias por participar en el sorteo BYD! Por favor, rellena el formulario.',
  requiredNote: 'Los campos marcados con * son obligatorios.',
  personalInfo: 'Datos personales',
  eligibility: 'Requisitos',
  vehiclePreferences: 'Preferencias de vehículo',
  termsConditions: 'Términos y condiciones',
  consentConfirmation: 'Consentimiento y confirmación',
  fullName: 'Nombre completo',
  fullNamePlaceholder: 'Nombre, Apellidos',
  email: 'Correo electrónico',
  emailPlaceholder: 'Tu email principal',
  phone: 'Teléfono',
  phonePlaceholder: 'Número de contacto válido',
  dateOfBirth: 'Fecha de nacimiento',
  dateOfBirthPlaceholder: 'DD/MM/AAAA',
  address: 'Dirección',
  addressPlaceholder: 'Calle, Ciudad, Provincia, Código postal',
  preferredContact: 'Método de contacto preferido',
  selectOne: 'Elige uno',
  emailOption: 'Email',
  phoneOption: 'Teléfono',
  bothOption: 'Ambos',
  residentQuestion: '¿Resides en {country}?',
  adultQuestion: '¿Tienes al menos 18 años?',
  previousPromotions: '¿Has participado en promociones BYD anteriores?',
  yes: 'Sí',
  no: 'No',
  whichModel: '¿En qué modelo BYD estás interesado?',
  otherSpecify: 'Otro (especificar)',
  modelPlaceholder: 'Nombre del modelo',
  ownCar: '¿Tienes actualmente un coche?',
  whyWin: '¿Por qué quieres ganar un vehículo BYD? (máx. 300 caracteres)',
  whyWinPlaceholder: 'Breve descripción',
  vehicleAtto3: 'BYD Atto 3',
  vehicleTang: 'BYD Tang',
  vehicleDolphin: 'BYD Dolphin',
  vehicleYuanPro: 'BYD Yuan Pro',
  vehicleOther: 'Otro',
  termsParagraph:
    'Al enviar confirmas que has leído y aceptas las bases oficiales del Sorteo BYD, que los datos son correctos y que aceptas ser contactado para la entrega del premio y actividades promocionales.',
  termsCheckbox: 'He leído y acepto las bases oficiales del Sorteo BYD. *',
  marketingConsent: '¿Consientes recibir comunicaciones comerciales de BYD?',
  confirmAccurate: 'Confirmo que la información proporcionada es correcta.',
  requiredFieldsNote: '* Campos obligatorios. Tus datos se envían de forma segura.',
  submitButton: 'Enviar participación',
  submitting: 'Enviando…',
  submitError: 'Algo ha fallado. Por favor, inténtalo de nuevo o contacta con soporte.',
  successTitle: '¡Gracias por participar!',
  successMessage:
    'Hemos recibido tu participación. Revisaremos tu solicitud y nos pondremos en contacto por email en 24–48 horas. Revisa también la carpeta de spam.',
  close: 'Cerrar',
}

const zhCN: Translations = {
  ...en,
  appTitle: '比亚迪抽奖汽车',
  appSubtitle: '参与即有机会赢得比亚迪汽车',
  footer: '© 比亚迪抽奖。所有参与须遵守官方规则。',
  formIntro: '感谢您参与比亚迪抽奖活动！请填写以下表单。',
  requiredNote: '标有 * 的为必填项。',
  personalInfo: '个人信息',
  eligibility: '资格',
  vehiclePreferences: '车型偏好',
  termsConditions: '条款与条件',
  consentConfirmation: '同意与确认',
  fullName: '姓名',
  fullNamePlaceholder: '名，姓',
  email: '电子邮箱',
  emailPlaceholder: '您的常用邮箱',
  phone: '电话号码',
  phonePlaceholder: '有效联系电话',
  dateOfBirth: '出生日期',
  dateOfBirthPlaceholder: '年/月/日',
  address: '居住地址',
  addressPlaceholder: '街道、城市、省/州、邮编',
  preferredContact: '首选联系方式',
  selectOne: '请选择',
  emailOption: '邮箱',
  phoneOption: '电话',
  bothOption: '均可',
  residentQuestion: '您是否是{country}居民？',
  adultQuestion: '您是否年满18岁？',
  previousPromotions: '您是否曾参与过比亚迪的促销活动？',
  yes: '是',
  no: '否',
  whichModel: '您对哪款比亚迪车型感兴趣？',
  otherSpecify: '其他（请说明）',
  modelPlaceholder: '车型名称',
  ownCar: '您目前是否拥有汽车？',
  whyWin: '您为什么想赢得比亚迪汽车？（最多300字）',
  whyWinPlaceholder: '简要描述',
  vehicleAtto3: '比亚迪 Atto 3',
  vehicleTang: '比亚迪 唐',
  vehicleDolphin: '比亚迪 海豚',
  vehicleYuanPro: '比亚迪 元 Pro',
  vehicleOther: '其他',
  termsParagraph:
    '提交即表示您已阅读并同意比亚迪抽奖官方条款与条件，所填信息真实正确，且若中选同意通过所选方式联系以安排奖品交付及宣传活动。',
  termsCheckbox: '我已阅读并同意比亚迪抽奖官方条款与条件。*',
  marketingConsent: '您是否同意接收比亚迪的营销信息？',
  confirmAccurate: '我确认所填信息准确无误。',
  requiredFieldsNote: '* 为必填项。您的数据将安全提交。',
  submitButton: '提交参与',
  submitting: '提交中…',
  submitError: '提交失败，请重试或联系客服。',
  successTitle: '感谢您的参与！',
  successMessage: '我们已收到您的提交。我们将在24–48小时内通过邮件与您联系，请留意收件箱（及垃圾邮件文件夹）。',
  close: '关闭',
}

const zhTW: Translations = {
  ...zhCN,
  appTitle: '比亞迪抽獎汽車',
  appSubtitle: '參與即有機會贏得比亞迪汽車',
  footer: '© 比亞迪抽獎。所有參與須遵守官方規則。',
  formIntro: '感謝您參與比亞迪抽獎活動！請填寫以下表單。',
  requiredNote: '標有 * 的為必填項。',
  personalInfo: '個人資訊',
  eligibility: '資格',
  vehiclePreferences: '車型偏好',
  termsConditions: '條款與條件',
  consentConfirmation: '同意與確認',
  fullName: '姓名',
  email: '電子郵箱',
  address: '居住地址',
  residentQuestion: '您是否是{country}居民？',
  adultQuestion: '您是否年滿18歲？',
  previousPromotions: '您是否曾參與過比亞迪的促銷活動？',
  whichModel: '您對哪款比亞迪車型感興趣？',
  termsParagraph:
    '提交即表示您已閱讀並同意比亞迪抽獎官方條款與條件，所填資訊真實正確，且若中選同意透過所選方式聯繫以安排獎品交付及宣傳活動。',
  termsCheckbox: '我已閱讀並同意比亞迪抽獎官方條款與條件。*',
  marketingConsent: '您是否同意接收比亞迪的營銷資訊？',
  confirmAccurate: '我確認所填資訊準確無誤。',
  requiredFieldsNote: '* 為必填項。您的資料將安全提交。',
  submitButton: '提交參與',
  successTitle: '感謝您的參與！',
  successMessage: '我們已收到您的提交。我們將在24–48小時內透過郵件與您聯繫，請留意收件匣（及垃圾郵件資料夾）。',
  vehicleAtto3: '比亞迪 Atto 3',
  vehicleTang: '比亞迪 唐',
  vehicleDolphin: '比亞迪 海豚',
  vehicleYuanPro: '比亞迪 元 Pro',
}

const ko: Translations = {
  ...en,
  appTitle: 'BYD 경품 자동차',
  appSubtitle: 'BYD 차량 당첨의 기회',
  footer: '© BYD 경품. 참가는 공식 규정에 따릅니다.',
  formIntro: 'BYD 경품 이벤트에 참여해 주셔서 감사합니다. 아래 양식을 작성해 주세요.',
  requiredNote: '* 표시된 항목은 필수입니다.',
  personalInfo: '개인 정보',
  eligibility: '참가 자격',
  vehiclePreferences: '차량 선호',
  termsConditions: '이용약관',
  consentConfirmation: '동의 및 확인',
  fullName: '성명',
  fullNamePlaceholder: '이름, 성',
  email: '이메일',
  emailPlaceholder: '주 이메일',
  phone: '연락처',
  phonePlaceholder: '유효한 연락처',
  dateOfBirth: '생년월일',
  dateOfBirthPlaceholder: 'MM/DD/YYYY',
  address: '주소',
  addressPlaceholder: '거리, 도시, 주/도, 우편번호',
  preferredContact: '선호 연락 방법',
  selectOne: '선택',
  emailOption: '이메일',
  phoneOption: '전화',
  bothOption: '둘 다',
  residentQuestion: '{country} 거주자이신가요?',
  adultQuestion: '만 18세 이상이신가요?',
  previousPromotions: '이전 BYD 프로모션에 참여한 적이 있으신가요?',
  yes: '예',
  no: '아니오',
  whichModel: '관심 있는 BYD 모델은?',
  otherSpecify: '기타 (직접 입력)',
  modelPlaceholder: '모델명',
  ownCar: '현재 차량을 소유하고 계신가요?',
  whyWin: 'BYD 차량에 당첨되고 싶은 이유는? (300자 이내)',
  whyWinPlaceholder: '간단히 작성',
  vehicleAtto3: 'BYD Atto 3',
  vehicleTang: 'BYD Tang',
  vehicleDolphin: 'BYD Dolphin',
  vehicleYuanPro: 'BYD Yuan Pro',
  vehicleOther: '기타',
  termsParagraph:
    '제출 시 BYD 경품 공식 이용약관을 읽었으며 동의하고, 제공한 정보가 정확하며, 당첨 시 상품 전달 및 프로모션을 위해 연락받는 것에 동의합니다.',
  termsCheckbox: 'BYD 경품 공식 이용약관을 읽었으며 동의합니다. *',
  marketingConsent: 'BYD 마케팅 수신에 동의하시나요?',
  confirmAccurate: '제공한 정보가 정확함을 확인합니다.',
  requiredFieldsNote: '* 필수 항목. 데이터는 안전하게 제출됩니다.',
  submitButton: '참가 신청',
  submitting: '제출 중…',
  submitError: '오류가 발생했습니다. 다시 시도하거나 고객 지원에 문의하세요.',
  successTitle: '참여해 주셔서 감사합니다!',
  successMessage:
    '제출이 접수되었습니다. 24–48시간 이내에 이메일로 연락드리겠습니다. 받은편지함과 스팸 폴더를 확인해 주세요.',
  close: '닫기',
}

const fr: Translations = {
  ...en,
  appTitle: 'Tirage BYD Voiture',
  appSubtitle: 'Participez pour tenter de gagner un véhicule BYD',
  footer: '© Tirage BYD. Toute participation soumise au règlement officiel.',
  formIntro: 'Merci de participer au tirage BYD ! Veuillez remplir le formulaire ci-dessous.',
  requiredNote: 'Les champs marqués d’un * sont obligatoires.',
  personalInfo: 'Informations personnelles',
  eligibility: 'Éligibilité',
  vehiclePreferences: 'Préférences véhicule',
  termsConditions: 'Conditions générales',
  consentConfirmation: 'Consentement et confirmation',
  fullName: 'Nom complet',
  fullNamePlaceholder: 'Prénom, Nom',
  email: 'Adresse e-mail',
  emailPlaceholder: 'Votre e-mail principal',
  phone: 'Téléphone',
  phonePlaceholder: 'Numéro de contact valide',
  dateOfBirth: 'Date de naissance',
  dateOfBirthPlaceholder: 'JJ/MM/AAAA',
  address: 'Adresse',
  addressPlaceholder: 'Rue, Ville, Région, Code postal',
  preferredContact: 'Méthode de contact préférée',
  selectOne: 'Choisir',
  emailOption: 'E-mail',
  phoneOption: 'Téléphone',
  bothOption: 'Les deux',
  residentQuestion: 'Résidez-vous dans {country} ?',
  adultQuestion: 'Avez-vous au moins 18 ans ?',
  previousPromotions: 'Avez-vous déjà participé à des opérations BYD ?',
  yes: 'Oui',
  no: 'Non',
  whichModel: 'Quel modèle BYD vous intéresse ?',
  otherSpecify: 'Autre (précisez)',
  modelPlaceholder: 'Nom du modèle',
  ownCar: 'Possédez-vous actuellement une voiture ?',
  whyWin: 'Pourquoi souhaitez-vous gagner un véhicule BYD ? (300 caractères max.)',
  whyWinPlaceholder: 'Courte description',
  vehicleAtto3: 'BYD Atto 3',
  vehicleTang: 'BYD Tang',
  vehicleDolphin: 'BYD Dolphin',
  vehicleYuanPro: 'BYD Yuan Pro',
  vehicleOther: 'Autre',
  termsParagraph:
    'En soumettant ce formulaire, vous confirmez avoir lu et accepté le règlement officiel du tirage BYD, que les informations fournies sont exactes et que vous acceptez d’être contacté en cas de gain pour la remise du prix et les actions promotionnelles.',
  termsCheckbox: 'J’ai lu et j’accepte le règlement officiel du tirage BYD. *',
  marketingConsent: 'Acceptez-vous de recevoir les communications marketing BYD ?',
  confirmAccurate: 'Je confirme que les informations fournies sont exactes.',
  requiredFieldsNote: '* Champs obligatoires. Vos données sont transmises de manière sécurisée.',
  submitButton: 'Envoyer ma participation',
  submitting: 'Envoi en cours…',
  submitError: 'Une erreur s’est produite. Veuillez réessayer ou contacter le support.',
  successTitle: 'Merci pour votre participation !',
  successMessage:
    'Votre participation a bien été reçue. Nous examinerons votre dossier et vous recontacterons par e-mail sous 24 à 48 heures. Pensez à vérifier votre boîte de réception et les spams.',
  close: 'Fermer',
}

const pt: Translations = {
  ...en,
  appTitle: 'Sorteio BYD Carro',
  appSubtitle: 'Participe para concorrer a um veículo BYD',
  footer: '© Sorteio BYD. Todas as participações sujeitas ao regulamento oficial.',
  formIntro: 'Obrigado por participar do sorteio BYD! Preencha o formulário abaixo.',
  requiredNote: 'Os campos marcados com * são obrigatórios.',
  personalInfo: 'Dados pessoais',
  eligibility: 'Elegibilidade',
  vehiclePreferences: 'Preferências de veículo',
  termsConditions: 'Termos e condições',
  consentConfirmation: 'Consentimento e confirmação',
  fullName: 'Nome completo',
  fullNamePlaceholder: 'Nome, Sobrenome',
  email: 'E-mail',
  emailPlaceholder: 'Seu e-mail principal',
  phone: 'Telefone',
  phonePlaceholder: 'Número de contacto válido',
  dateOfBirth: 'Data de nascimento',
  dateOfBirthPlaceholder: 'DD/MM/AAAA',
  address: 'Morada',
  addressPlaceholder: 'Rua, Cidade, Estado, Código postal',
  preferredContact: 'Método de contacto preferido',
  selectOne: 'Selecione um',
  emailOption: 'E-mail',
  phoneOption: 'Telefone',
  bothOption: 'Ambos',
  residentQuestion: 'É residente em {country}?',
  adultQuestion: 'Tem pelo menos 18 anos?',
  previousPromotions: 'Já participou em promoções BYD anteriores?',
  yes: 'Sim',
  no: 'Não',
  whichModel: 'Em que modelo BYD está interessado?',
  otherSpecify: 'Outro (especifique)',
  modelPlaceholder: 'Nome do modelo',
  ownCar: 'Possui atualmente um carro?',
  whyWin: 'Por que quer ganhar um veículo BYD? (até 300 caracteres)',
  whyWinPlaceholder: 'Breve descrição',
  vehicleAtto3: 'BYD Atto 3',
  vehicleTang: 'BYD Tang',
  vehicleDolphin: 'BYD Dolphin',
  vehicleYuanPro: 'BYD Yuan Pro',
  vehicleOther: 'Outro',
  termsParagraph:
    'Ao enviar, confirma que leu e aceita o regulamento oficial do Sorteio BYD, que os dados são corretos e que aceita ser contactado para entrega do prémio e atividades promocionais.',
  termsCheckbox: 'Li e aceito o regulamento oficial do Sorteio BYD. *',
  marketingConsent: 'Consente em receber comunicações de marketing da BYD?',
  confirmAccurate: 'Confirmo que as informações fornecidas são corretas.',
  requiredFieldsNote: '* Campos obrigatórios. Os seus dados são enviados de forma segura.',
  submitButton: 'Enviar participação',
  submitting: 'A enviar…',
  submitError: 'Ocorreu um erro. Tente novamente ou contacte o apoio.',
  successTitle: 'Obrigado por participar!',
  successMessage:
    'A sua participação foi recebida. Analisaremos o seu pedido e entraremos em contacto por e-mail em 24–48 horas. Verifique a caixa de entrada e a pasta de spam.',
  close: 'Fechar',
}

const ru: Translations = {
  ...en,
  appTitle: 'Розыгрыш BYD Автомобиль',
  appSubtitle: 'Участвуйте в розыгрыше автомобиля BYD',
  footer: '© Розыгрыш BYD. Участие регулируется официальными правилами.',
  formIntro: 'Спасибо за участие в розыгрыше BYD! Заполните форму ниже.',
  requiredNote: 'Поля, отмеченные *, обязательны.',
  personalInfo: 'Личные данные',
  eligibility: 'Условия участия',
  vehiclePreferences: 'Предпочтения по автомобилю',
  termsConditions: 'Условия и положения',
  consentConfirmation: 'Согласие и подтверждение',
  fullName: 'ФИО',
  fullNamePlaceholder: 'Имя, Фамилия',
  email: 'Электронная почта',
  emailPlaceholder: 'Ваш основной e-mail',
  phone: 'Телефон',
  phonePlaceholder: 'Действительный контактный номер',
  dateOfBirth: 'Дата рождения',
  dateOfBirthPlaceholder: 'ДД/ММ/ГГГГ',
  address: 'Адрес проживания',
  addressPlaceholder: 'Улица, Город, Регион, Индекс',
  preferredContact: 'Предпочтительный способ связи',
  selectOne: 'Выберите',
  emailOption: 'E-mail',
  phoneOption: 'Телефон',
  bothOption: 'Оба',
  residentQuestion: 'Вы проживаете в {country}?',
  adultQuestion: 'Вам исполнилось 18 лет?',
  previousPromotions: 'Участвовали ли вы в акциях BYD ранее?',
  yes: 'Да',
  no: 'Нет',
  whichModel: 'Какая модель BYD вас интересует?',
  otherSpecify: 'Другое (уточните)',
  modelPlaceholder: 'Название модели',
  ownCar: 'Есть ли у вас сейчас автомобиль?',
  whyWin: 'Почему вы хотите выиграть автомобиль BYD? (до 300 символов)',
  whyWinPlaceholder: 'Краткое описание',
  vehicleAtto3: 'BYD Atto 3',
  vehicleTang: 'BYD Tang',
  vehicleDolphin: 'BYD Dolphin',
  vehicleYuanPro: 'BYD Yuan Pro',
  vehicleOther: 'Другое',
  termsParagraph:
    'Отправляя форму, вы подтверждаете, что прочитали и согласны с официальными правилами розыгрыша BYD, что указанные данные верны и согласны на связь для вручения приза и рекламных активностей.',
  termsCheckbox: 'Я прочитал(а) и согласен(на) с официальными правилами розыгрыша BYD. *',
  marketingConsent: 'Согласны ли вы получать рекламные рассылки BYD?',
  confirmAccurate: 'Подтверждаю, что указанные данные верны.',
  requiredFieldsNote: '* Обязательные поля. Данные передаются безопасно.',
  submitButton: 'Отправить заявку',
  submitting: 'Отправка…',
  submitError: 'Произошла ошибка. Попробуйте снова или обратитесь в поддержку.',
  successTitle: 'Спасибо за участие!',
  successMessage:
    'Ваша заявка получена. Мы рассмотрим её и свяжемся с вами по e-mail в течение 24–48 часов. Проверьте почту и папку «Спам».',
  close: 'Закрыть',
}

const it: Translations = {
  ...en,
  appTitle: 'Concorso BYD Auto',
  appSubtitle: 'Partecipa per vincere un veicolo BYD',
  footer: '© Concorso BYD. Partecipazione soggetta al regolamento ufficiale.',
  formIntro: 'Grazie per aver partecipato al concorso BYD! Compila il modulo qui sotto.',
  requiredNote: 'I campi contrassegnati con * sono obbligatori.',
  personalInfo: 'Dati personali',
  eligibility: 'Requisiti',
  vehiclePreferences: 'Preferenze veicolo',
  termsConditions: 'Termini e condizioni',
  consentConfirmation: 'Consenso e conferma',
  fullName: 'Nome completo',
  fullNamePlaceholder: 'Nome, Cognome',
  email: 'Indirizzo e-mail',
  emailPlaceholder: 'La tua e-mail principale',
  phone: 'Telefono',
  phonePlaceholder: 'Numero di contatto valido',
  dateOfBirth: 'Data di nascita',
  dateOfBirthPlaceholder: 'GG/MM/AAAA',
  address: 'Indirizzo di residenza',
  addressPlaceholder: 'Via, Città, Provincia, CAP',
  preferredContact: 'Metodo di contatto preferito',
  selectOne: 'Seleziona',
  emailOption: 'E-mail',
  phoneOption: 'Telefono',
  bothOption: 'Entrambi',
  residentQuestion: 'Sei residente in {country}?',
  adultQuestion: 'Hai almeno 18 anni?',
  previousPromotions: 'Hai già partecipato a promozioni BYD?',
  yes: 'Sì',
  no: 'No',
  whichModel: 'Quale modello BYD ti interessa?',
  otherSpecify: 'Altro (specificare)',
  modelPlaceholder: 'Nome del modello',
  ownCar: 'Possiedi attualmente un\'auto?',
  whyWin: 'Perché vorresti vincere un veicolo BYD? (max 300 caratteri)',
  whyWinPlaceholder: 'Breve descrizione',
  vehicleAtto3: 'BYD Atto 3',
  vehicleTang: 'BYD Tang',
  vehicleDolphin: 'BYD Dolphin',
  vehicleYuanPro: 'BYD Yuan Pro',
  vehicleOther: 'Altro',
  termsParagraph:
    'Inviando il modulo confermi di aver letto e accettato il regolamento ufficiale del Concorso BYD, che i dati sono corretti e di accettare di essere contattato per la consegna del premio e attività promozionali.',
  termsCheckbox: 'Ho letto e accetto il regolamento ufficiale del Concorso BYD. *',
  marketingConsent: 'Acconsenti a ricevere comunicazioni commerciali BYD?',
  confirmAccurate: 'Confermo che le informazioni fornite sono corrette.',
  requiredFieldsNote: '* Campi obbligatori. I dati sono inviati in modo sicuro.',
  submitButton: 'Invia partecipazione',
  submitting: 'Invio in corso…',
  submitError: 'Si è verificato un errore. Riprova o contatta l\'assistenza.',
  successTitle: 'Grazie per aver partecipato!',
  successMessage:
    'La tua partecipazione è stata ricevuta. Esamineremo la tua richiesta e ti contatteremo via e-mail entro 24–48 ore. Controlla la posta in arrivo e la cartella spam.',
  close: 'Chiudi',
}

const ja: Translations = {
  ...en,
  appTitle: 'BYD キャンペーン 自動車',
  appSubtitle: 'BYD車を当てるチャンスにご応募ください',
  footer: '© BYDキャンペーン。応募は公式規約に従います。',
  formIntro: 'BYDキャンペーンへご応募いただきありがとうございます。下記のフォームをご記入ください。',
  requiredNote: '* の項目は必須です。',
  personalInfo: '個人情報',
  eligibility: '応募資格',
  vehiclePreferences: '車種のご希望',
  termsConditions: '利用規約',
  consentConfirmation: '同意と確認',
  fullName: '氏名',
  fullNamePlaceholder: '姓、名',
  email: 'メールアドレス',
  emailPlaceholder: 'ご使用のメールアドレス',
  phone: '電話番号',
  phonePlaceholder: '有効な連絡先',
  dateOfBirth: '生年月日',
  dateOfBirthPlaceholder: '年/月/日',
  address: '住所',
  addressPlaceholder: '住所、市区町村、都道府県、郵便番号',
  preferredContact: 'ご希望の連絡方法',
  selectOne: '選択',
  emailOption: 'メール',
  phoneOption: '電話',
  bothOption: '両方',
  residentQuestion: '{country}の居住者ですか？',
  adultQuestion: '18歳以上ですか？',
  previousPromotions: '過去にBYDのキャンペーンに参加したことはありますか？',
  yes: 'はい',
  no: 'いいえ',
  whichModel: 'ご希望のBYDモデルは？',
  otherSpecify: 'その他（ご記入ください）',
  modelPlaceholder: 'モデル名',
  ownCar: '現在お持ちの車はありますか？',
  whyWin: 'BYD車に当選したい理由は？（300文字以内）',
  whyWinPlaceholder: '簡単にご記入ください',
  vehicleAtto3: 'BYD Atto 3',
  vehicleTang: 'BYD Tang',
  vehicleDolphin: 'BYD Dolphin',
  vehicleYuanPro: 'BYD Yuan Pro',
  vehicleOther: 'その他',
  termsParagraph:
    '送信により、BYDキャンペーンの公式規約を読み同意したこと、記載内容が正確であること、当選時に景品のお届けやプロモーションのため連絡を受けることに同意したことを確認します。',
  termsCheckbox: 'BYDキャンペーン公式規約を読み同意します。*',
  marketingConsent: 'BYDのマーケティング情報の受信に同意しますか？',
  confirmAccurate: '記載内容が正確であることを確認します。',
  requiredFieldsNote: '* 必須項目。データは安全に送信されます。',
  submitButton: '応募する',
  submitting: '送信中…',
  submitError: 'エラーが発生しました。再度お試しいただくか、サポートまでお問い合わせください。',
  successTitle: 'ご応募ありがとうございます！',
  successMessage:
    'ご応募を受け付けました。24〜48時間以内にメールでご連絡いたします。受信トレイと迷惑メールフォルダをご確認ください。',
  close: '閉じる',
}

const translations: Record<Locale, Translations> = {
  en,
  de,
  'en-SG': { ...en, appSubtitle: 'Enter for a chance to win a BYD vehicle' },
  es,
  fr,
  pt,
  ru,
  it,
  ja,
  'zh-TW': zhTW,
  'zh-CN': zhCN,
  ko,
  'zh-HK': zhTW,
}

export function getTranslations(locale: Locale): Translations {
  return translations[locale] ?? en
}

export function t(locale: Locale, key: keyof Translations, replace?: Record<string, string>): string {
  const text = (translations[locale] ?? en)[key] ?? (en as Translations)[key] ?? ''
  if (!replace) return text
  return Object.entries(replace).reduce((acc, [k, v]) => acc.replace(`{${k}}`, v), text)
}

export type TFunction = (key: keyof Translations, replace?: Record<string, string>) => string
