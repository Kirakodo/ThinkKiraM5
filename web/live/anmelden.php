<?php
// ThinkKira – Live-Standort: Login (eingebunden von live.php, wenn niemand angemeldet ist) und Ziel für An- und Abmelden (POST).
// Aussehen wie das Login-Fenster von devsven.de (style/ds/modale.css). Benutzer: Interface → Zugänge & Einstellungen → „ThinkKira Live“.
// SPDX-License-Identifier: GPL-3.0-only
require_once __DIR__ . '/../../../../../_includes/thinkkira_live.php';

if (!isset($api)) { // direkt aufgerufen
    $k = tkl_gruppe_sauber($_POST['k'] ?? '');
    $ziel = '/ThinkKira/Live' . ($k !== '' ? '?k=' . $k : '');
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST')
        ds_redirect($ziel);
    if (($_POST['aktion'] ?? '') === 'abmelden') {
        ds_logout();
        ds_redirect('/ThinkKira/Live');
    }
    $r = tkl_login($_POST['user'] ?? '', $_POST['pass'] ?? '');
    if ($r === '2fa')
        ds_redirect('/_scripts/php/Auth/zweitfaktor.php');
    ds_redirect($ziel . ($r === 'ok' ? '' : ($k !== '' ? '&' : '?') . 'm=' . $r));
}

$en = ($_GET['lang'] ?? $_COOKIE['lang'] ?? 'de') === 'en';
$t = $en
    ? ['sub' => 'Sign in to see the map', 'user' => 'Username', 'pass' => 'Password', 'show' => 'Show password', 'login' => 'Log in',
        'invalid' => 'Username or password is wrong.', 'locked' => 'Too many attempts. Please try again in 15 minutes.', 'rechte' => 'This account may not see the map.',
        'error' => 'That did not work. Please try again.', 'konto' => 'Do you use Google or Discord? <a href="/">Log in on devsven.de</a>, then open this page again.']
    : ['sub' => 'Melde dich an, um die Karte zu sehen', 'user' => 'Benutzername', 'pass' => 'Passwort', 'show' => 'Passwort anzeigen', 'login' => 'Einloggen',
        'invalid' => 'Benutzername oder Passwort ist falsch.', 'locked' => 'Zu viele Versuche. Bitte in 15 Minuten noch einmal.', 'rechte' => 'Dieses Konto darf die Karte nicht sehen.',
        'error' => 'Das hat nicht geklappt. Bitte noch einmal.', 'konto' => 'Du nutzt Google oder Discord? Erst auf <a href="/">devsven.de einloggen</a>, dann diese Seite neu öffnen.'];
$m = is_string($_GET['m'] ?? null) ? $_GET['m'] : '';
$fehler = in_array($m, ['invalid', 'locked', 'rechte', 'error'], true) ? $t[$m] : (ds_user() ? $t['rechte'] : '');
$v = fn($f) => (int)@filemtime(__DIR__ . '/../../../../..' . $f);
?><!DOCTYPE html>
<html lang="<?= $en ? 'en' : 'de' ?>" data-bs-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0b0f14">
<title>ThinkKira Live – Login</title>
<link href="/_vendor/bootstrap/bootstrap.min.css?v=5.3.8" rel="stylesheet">
<link href="/_vendor/fontawesome/css/all.min.css?v=5.15.4" rel="stylesheet">
<link href="/style/ds/modale.css?v=<?= $v('/style/ds/modale.css') ?>" rel="stylesheet">
<style>
  body { min-height: 100vh; margin: 0; display: flex; align-items: center; justify-content: center; padding: 1rem; font-family: system-ui, sans-serif;
    background: #0b0f14 radial-gradient(#1c2633 1px, transparent 1px) 0 0 / 22px 22px; }
  #ModalLogin { width: 100%; max-width: 400px; }
  #ModalLogin .modal-content { display: flex; }
  #ModalLogin .ds-login__klein { text-align: center; padding: 0 2rem 1.5rem; margin: 0; }
  #ModalLogin .ds-login__meldung { margin: 0 0 1rem; }
</style>
</head>
<body>
<main id="ModalLogin">
  <div class="modal-content">
    <div class="modal-header">
      <span class="ds-login__mark">TK</span>
      <h1 class="modal-title">ThinkKira Live</h1>
      <p class="ds-login__sub"><?= $t['sub'] ?></p>
    </div>
    <form method="post" action="<?= TK_LIVE ?>anmelden.php">
      <?php if ($key !== ''): ?><input type="hidden" name="k" value="<?= htmlspecialchars($key) ?>"><?php endif; ?>
      <div class="modal-body">
        <?php if ($fehler !== ''): ?><div class="ds-login__meldung is-fehler" role="alert"><?= htmlspecialchars($fehler) ?></div><?php endif; ?>
        <label class="ds-login__label" for="user"><?= $t['user'] ?></label>
        <div class="ds-login__field"><i class="fas fa-user ds-login__icon"></i><input id="user" name="user" class="ds-login__input" autocomplete="username" autocapitalize="none" spellcheck="false" required autofocus></div>
        <label class="ds-login__label" for="pass"><?= $t['pass'] ?></label>
        <div class="ds-login__field"><i class="fas fa-lock ds-login__icon"></i><input id="pass" name="pass" type="password" class="ds-login__input ds-login__input--pass" autocomplete="current-password" required>
          <button type="button" class="ds-login__eye" aria-label="<?= $t['show'] ?>" title="<?= $t['show'] ?>"><i class="fas fa-eye"></i><i class="fas fa-eye-slash"></i></button></div>
      </div>
      <div class="modal-footer"><button class="ds-login__submit"><?= $t['login'] ?> <i class="fas fa-arrow-right"></i></button></div>
    </form>
    <p class="ds-login__klein"><?= $t['konto'] ?></p>
  </div>
</main>
<script>
  document.querySelector(".ds-login__eye").onclick = (e) => {
    const p = document.getElementById("pass"), an = p.type === "password";
    p.type = an ? "text" : "password";
    e.currentTarget.classList.toggle("is-visible", an);
  };
</script>
</body>
</html>
