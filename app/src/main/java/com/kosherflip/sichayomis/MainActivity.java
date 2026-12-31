package com.kosherflip.sichayomis;

import android.app.Activity;
import android.os.Bundle;
import android.view.*;
import android.webkit.*;
import android.widget.FrameLayout;

public class MainActivity extends Activity {
    private WebView web;
    private FrameLayout root;
    private View splash;
    private int tries;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(90);
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (!r.isForMainFrame()) return false;
                String host = r.getUrl().getHost();
                return host == null || !(host.equals("thedailysicha.com") || host.endsWith(".thedailysicha.com"));
            }
        });
        root = new FrameLayout(this);
        splash = new View(this);
        splash.setBackgroundResource(R.drawable.splash);
        root.addView(web);
        root.addView(splash);
        setContentView(root);
        getWindow().setDecorFitsSystemWindows(false);
        getWindow().setNavigationBarColor(0);
        getWindow().setNavigationBarContrastEnforced(false);
        root.setOnApplyWindowInsetsListener((v, i) -> {
            ((FrameLayout.LayoutParams) web.getLayoutParams()).topMargin = i.getInsets(WindowInsets.Type.statusBars()).top;
            web.requestLayout();
            return i;
        });
        getWindow().getDecorView().getViewTreeObserver().addOnPreDrawListener(() -> {
            View bar = findViewById(getResources().getIdentifier("decor_menu_bar", "id", "android"));
            if (bar != null) bar.setVisibility(View.GONE);
            View nav = findViewById(android.R.id.navigationBarBackground);
            if (nav != null) nav.setAlpha(0f);
            return true;
        });
        web.loadUrl("https://thedailysicha.com/");
        web.requestFocus();
        web.post(new Runnable() { public void run() { web.setKeepScreenOn(getSystemService(android.media.AudioManager.class).isMusicActive()); web.postDelayed(this, 2000); } });
        waitForText();
    }

    private void waitForText() {
        web.evaluateJavascript("document.body && document.body.innerText.indexOf('\u05ea\u05d5\u05db\u05df') >= 0 ? 999 : 0", n -> {
            if (Integer.parseInt(n.replaceAll("[^0-9]", "0")) > 100 || ++tries > 100) {
                web.postVisualStateCallback(1, new WebView.VisualStateCallback() { @Override public void onComplete(long id) { splash.animate().alpha(0f).setDuration(150).withEndAction(() -> root.removeView(splash)); } });
                addPlayButton();
            } else web.postDelayed(this::waitForText, 80);
        });
    }

    private void addPlayButton() {
        try (java.io.InputStream in = getAssets().open("play.js")) {
            web.evaluateJavascript(new java.util.Scanner(in, "UTF-8").useDelimiter("\\A").next(), null);
        } catch (java.io.IOException ignored) { }
    }

    @Override public void onWindowFocusChanged(boolean has) {
        super.onWindowFocusChanged(has);
        WindowInsetsController bars = getWindow().getInsetsController();
        if (bars != null) bars.hide(WindowInsets.Type.navigationBars());
    }

    @Override public boolean onCreatePanelMenu(int id, Menu menu) { return false; }

    @Override protected void onDestroy() { root.removeView(web); web.destroy(); super.onDestroy(); }

    @Override public void onBackPressed() {
        if (web.canGoBack()) web.goBack(); else if (getSystemService(android.media.AudioManager.class).isMusicActive()) moveTaskToBack(true); else super.onBackPressed();
    }
}