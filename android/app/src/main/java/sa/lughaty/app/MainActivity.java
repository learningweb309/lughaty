package sa.lughaty.app;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Insets;
import android.media.AudioAttributes;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.WindowInsets;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import org.json.JSONObject;
import java.io.ByteArrayInputStream;
import java.io.FileNotFoundException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

public final class MainActivity extends Activity {
    private static final int AUDIO_PERMISSION_REQUEST = 41;
    private static final String APP_HOST = "appassets.androidplatform.net";
    private static final String ASSET_PREFIX = "/assets/www/";
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private WebView webView;
    private TextToSpeech textToSpeech;
    private boolean ttsReady = false;
    private boolean ttsUnavailable = false;
    private String pendingText, pendingLanguage, pendingUtteranceId;
    private float pendingRate = 0.82f;
    private int utteranceSequence = 0;
    private PermissionRequest pendingPermissionRequest;
    private final String startUrl = "https://" + APP_HOST + ASSET_PREFIX + "index.html";

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(android.graphics.Color.rgb(14, 59, 55));
        getWindow().setNavigationBarColor(android.graphics.Color.rgb(14, 59, 55));

        webView = new WebView(this);
        webView.setOnApplyWindowInsetsListener((view, insets) -> {
            int left, top, right, bottom;
            if (Build.VERSION.SDK_INT >= 30) {
                Insets bars = insets.getInsets(WindowInsets.Type.systemBars());
                left = bars.left; top = bars.top; right = bars.right; bottom = bars.bottom;
            } else {
                left = insets.getSystemWindowInsetLeft(); top = insets.getSystemWindowInsetTop();
                right = insets.getSystemWindowInsetRight(); bottom = insets.getSystemWindowInsetBottom();
            }
            view.setPadding(left, top, right, bottom);
            return insets;
        });

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setSupportZoom(false);
        settings.setTextZoom(100);
        webView.addJavascriptInterface(new NativeSpeechBridge(), "LughatyNativeSpeech");

        webView.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (APP_HOST.equals(uri.getHost()) && "https".equalsIgnoreCase(uri.getScheme())) {
                    return serveLocalAsset(uri.getPath());
                }
                return super.shouldInterceptRequest(view, request);
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (APP_HOST.equals(uri.getHost())) return false;
                String scheme = uri.getScheme();
                if ("https".equalsIgnoreCase(scheme) || "http".equalsIgnoreCase(scheme)) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, uri)); } catch (Exception ignored) { }
                }
                return true;
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override public void onPermissionRequest(PermissionRequest request) {
                runOnUiThread(() -> {
                    boolean asksForAudio = false;
                    for (String resource : request.getResources()) {
                        if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(resource)) asksForAudio = true;
                    }
                    if (!asksForAudio) { request.deny(); return; }
                    if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
                        request.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
                    } else {
                        pendingPermissionRequest = request;
                        requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, AUDIO_PERMISSION_REQUEST);
                    }
                });
            }
            @Override public void onPermissionRequestCanceled(PermissionRequest request) {
                if (pendingPermissionRequest == request) pendingPermissionRequest = null;
            }
        });

        setContentView(webView);
        initTextToSpeech();
        if (state == null) webView.loadUrl(startUrl);
        else webView.restoreState(state);
    }

    private void initTextToSpeech() {
        textToSpeech = new TextToSpeech(getApplicationContext(), status -> {
            if (status != TextToSpeech.SUCCESS || textToSpeech == null) {
                ttsUnavailable = true;
                if (pendingUtteranceId != null) {
                    String failedId = pendingUtteranceId;
                    pendingText = pendingLanguage = pendingUtteranceId = null;
                    notifySpeechFinished(failedId, true);
                }
                return;
            }
            textToSpeech.setAudioAttributes(new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_ASSISTANCE_ACCESSIBILITY)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                    .build());
            textToSpeech.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String utteranceId) { }
                @Override public void onDone(String utteranceId) { notifySpeechFinished(utteranceId, false); }
                @Override public void onError(String utteranceId) { notifySpeechFinished(utteranceId, true); }
                @Override public void onError(String utteranceId, int errorCode) { notifySpeechFinished(utteranceId, true); }
                @Override public void onStop(String utteranceId, boolean interrupted) { notifySpeechFinished(utteranceId, true); }
            });
            ttsReady = true;
            if (pendingText != null) {
                String text = pendingText, language = pendingLanguage, id = pendingUtteranceId;
                float rate = pendingRate;
                pendingText = pendingLanguage = pendingUtteranceId = null;
                speakNative(text, language, rate, id);
            }
        });
    }

    private final class NativeSpeechBridge {
        @JavascriptInterface public void speak(String text, String language, float rate, String utteranceId) {
            String safeText = text == null ? "" : text.trim();
            String lang = language == null ? "en-US" : language;
            String id = utteranceId == null ? "lughaty-" + (++utteranceSequence) : utteranceId;
            mainHandler.post(() -> {
                if (safeText.isEmpty() || ttsUnavailable) { notifySpeechFinished(id, true); return; }
                if (!ttsReady || textToSpeech == null) {
                    pendingText = safeText; pendingLanguage = lang; pendingRate = rate; pendingUtteranceId = id;
                    return;
                }
                speakNative(safeText, lang, rate, id);
            });
        }
        @JavascriptInterface public void cancel() {
            mainHandler.post(() -> {
                pendingText = pendingLanguage = pendingUtteranceId = null;
                if (ttsReady && textToSpeech != null) textToSpeech.stop();
            });
        }
    }

    private void speakNative(String text, String language, float rate, String utteranceId) {
        if (textToSpeech == null || !ttsReady) return;
        Locale desired = Locale.forLanguageTag(language == null ? "en-US" : language);
        int languageStatus = textToSpeech.setLanguage(desired);
        if (languageStatus == TextToSpeech.LANG_MISSING_DATA || languageStatus == TextToSpeech.LANG_NOT_SUPPORTED) {
            notifySpeechFinished(utteranceId, true);
            return;
        }
        Voice voice = bestVoice(desired);
        if (voice != null) textToSpeech.setVoice(voice);
        textToSpeech.setSpeechRate(Math.max(0.25f, Math.min(2.0f, rate)));
        int result = textToSpeech.speak(text, TextToSpeech.QUEUE_FLUSH, null, utteranceId);
        if (result == TextToSpeech.ERROR) notifySpeechFinished(utteranceId, true);
    }

    private Voice bestVoice(Locale desired) {
        if (textToSpeech == null || textToSpeech.getVoices() == null) return null;
        Set<Voice> voices = textToSpeech.getVoices();
        Voice best = null;
        int bestScore = Integer.MIN_VALUE;
        for (Voice voice : voices) {
            Locale candidate = voice.getLocale();
            if (!candidate.getLanguage().equalsIgnoreCase(desired.getLanguage())) continue;
            int score = 20;
            if (!desired.getCountry().isEmpty() && candidate.getCountry().equalsIgnoreCase(desired.getCountry())) score += 100;
            else if (!candidate.getCountry().isEmpty()) score -= 15;
            if (voice.getQuality() >= Voice.QUALITY_HIGH) score += 12;
            else if (voice.getQuality() >= Voice.QUALITY_NORMAL) score += 5;
            if (!voice.isNetworkConnectionRequired()) score += 3;
            if (score > bestScore) { best = voice; bestScore = score; }
        }
        return best;
    }

    private void notifySpeechFinished(String utteranceId, boolean failed) {
        if (utteranceId == null || webView == null) return;
        String js = "window.LughatySpeechNativeEnded && window.LughatySpeechNativeEnded(" +
                JSONObject.quote(utteranceId) + "," + (failed ? "true" : "false") + ");";
        webView.post(() -> { if (webView != null) webView.evaluateJavascript(js, null); });
    }

    private WebResourceResponse serveLocalAsset(String path) {
        if (path == null || !path.startsWith(ASSET_PREFIX) || path.contains("..")) return notFound();
        String relative = path.substring(ASSET_PREFIX.length());
        if (relative.isEmpty()) relative = "index.html";
        String mime = mimeType(relative);
        String encoding = (mime.startsWith("text/") || mime.contains("javascript") || mime.contains("json")) ? "UTF-8" : null;
        try {
            InputStream stream = getAssets().open("www/" + relative);
            return new WebResourceResponse(mime, encoding, 200, "OK", corsHeaders(), stream);
        } catch (FileNotFoundException e) {
            return notFound();
        } catch (Exception e) {
            return notFound();
        }
    }

    private WebResourceResponse notFound() {
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", corsHeaders(), new ByteArrayInputStream(new byte[0]));
    }

    private Map<String, String> corsHeaders() {
        Map<String, String> headers = new HashMap<>();
        headers.put("Cache-Control", "public, max-age=3600");
        headers.put("Access-Control-Allow-Origin", "*");
        headers.put("X-Content-Type-Options", "nosniff");
        return headers;
    }

    private String mimeType(String file) {
        String ext = file.substring(file.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT);
        switch (ext) {
            case "html": return "text/html";
            case "css": return "text/css";
            case "js": return "application/javascript";
            case "json": return "application/json";
            case "svg": return "image/svg+xml";
            case "png": return "image/png";
            case "jpg": case "jpeg": return "image/jpeg";
            case "webp": return "image/webp";
            case "woff": return "font/woff";
            case "woff2": return "font/woff2";
            default: return "application/octet-stream";
        }
    }

    @Override public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(requestCode, permissions, results);
        if (requestCode == AUDIO_PERMISSION_REQUEST && pendingPermissionRequest != null) {
            if (results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED) {
                pendingPermissionRequest.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
            } else pendingPermissionRequest.deny();
            pendingPermissionRequest = null;
        }
    }

    @Override protected void onSaveInstanceState(Bundle outState) {
        if (webView != null) webView.saveState(outState);
        super.onSaveInstanceState(outState);
    }

    @Override public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else super.onBackPressed();
    }

    @Override protected void onDestroy() {
        pendingPermissionRequest = null;
        if (textToSpeech != null) { textToSpeech.stop(); textToSpeech.shutdown(); textToSpeech = null; }
        if (webView != null) { webView.destroy(); webView = null; }
        super.onDestroy();
    }
}
