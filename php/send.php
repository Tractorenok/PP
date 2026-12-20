<?php
// приём заявок со всех форм сайта
header('Content-Type: application/json; charset=utf-8');

// принимаем только POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Только POST'], JSON_UNESCAPED_UNICODE);
    exit;
}

// бот заполнил поле-ловушку: отвечаем "ок", но ничего не отправляем
if (!empty($_POST['website'])) {
    echo json_encode(['ok' => true]);
    exit;
}

$forms = [
    'hero' => 'Первый экран',
    'calc' => 'Калькулятор',
    'wheel' => 'Колесо скидок',
    'final' => 'Финальная форма',
    'callback' => 'Заказать звонок',
];

$formName = trim($_POST['form_name'] ?? '');
$phone = trim($_POST['phone'] ?? '');
$errors = [];

// проверяем ещё раз: проверку в браузере легко обойти
if (!isset($forms[$formName])) {
    $errors['form_name'] = 'Неизвестная форма';
}

if (strlen(preg_replace('/\D/', '', $phone)) !== 11) {
    $errors['phone'] = 'Введите номер полностью';
}

if (($formName === 'hero' || $formName === 'final') && trim($_POST['product'] ?? '') === '') {
    $errors['product'] = 'Заполните это поле';
}

if ($formName === 'calc' && trim($_POST['name'] ?? '') === '') {
    $errors['name'] = 'Заполните это поле';
}

if ($errors) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'errors' => $errors], JSON_UNESCAPED_UNICODE);
    exit;
}

// какие поля и как подписать в заявке
$labels = [
    'name' => 'Имя',
    'phone' => 'Телефон',
    'product' => 'Что продаёт',
    'budget' => 'Бюджет',
    'site' => 'Сайт',
    'prize' => 'Приз',
    'niche' => 'Ниша',
    'niche_other' => 'Ниша (своя)',
    'brand' => 'Бренд',
    'seo' => 'SEO',
    'context' => 'Контекстная реклама',
    'social' => 'Соцсети',
    'crm' => 'CRM',
];

$text = 'Заявка: ' . $forms[$formName] . "\n";

foreach ($labels as $key => $label) {
    $value = trim($_POST[$key] ?? '');
    if ($value !== '' && $value !== 'no') {
        // htmlspecialchars, чтобы чужой html из формы не сработал там, где заявку будут читать
        $text .= $label . ': ' . htmlspecialchars($value) . "\n";
    }
}

// настройки (токен Telegram) лежат в config.php, его нет в git
$config = [];
if (file_exists(__DIR__ . '/config.php')) {
    $config = require __DIR__ . '/config.php';
}

if (!empty($config['telegram_token'])) {
    // отправка в Telegram-бота
    $url = 'https://api.telegram.org/bot' . $config['telegram_token'] . '/sendMessage?' . http_build_query([
        'chat_id' => $config['telegram_chat_id'],
        'text' => $text,
    ]);
    $sent = @file_get_contents($url) !== false;
} else {
    // настроек нет (например, локально): сохраняем заявку в файл
    $sent = file_put_contents(__DIR__ . '/leads.txt', date('Y-m-d H:i') . "\n" . $text . "\n", FILE_APPEND) !== false;
}

if (!$sent) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Не удалось отправить'], JSON_UNESCAPED_UNICODE);
    exit;
}

echo json_encode(['ok' => true]);
