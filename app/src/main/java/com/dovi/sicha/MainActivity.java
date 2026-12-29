package com.dovi.sicha;

import android.app.Activity;
import android.os.Bundle;
import android.view.*;
import android.webkit.*;

public class MainActivity extends Activity {
    private WebView web;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setTextZoom(90);
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (!r.isForMainFrame()) return false;
                String host = r.getUrl().getHost();
                return host == null || !(host.equals("thedailysicha.com") || host.endsWith(".thedailysicha.com"));
            }
        });
        final android.widget.FrameLayout root = new android.widget.FrameLayout(this);
        final View splash = new View(this);
        splash.setBackgroundResource(R.drawable.splash);
        root.addView(web);
        root.addView(splash);
        setContentView(root); getWindow().setDecorFitsSystemWindows(false); getWindow().setNavigationBarColor(0); getWindow().setNavigationBarContrastEnforced(false); root.setOnApplyWindowInsetsListener((v, i) -> { v.setPadding(0, i.getInsets(WindowInsets.Type.statusBars()).top, 0, 0); return i; }); getWindow().getDecorView().getViewTreeObserver().addOnPreDrawListener(() -> { View nav = findViewById(android.R.id.navigationBarBackground); if (nav != null) nav.setAlpha(0f); return true; });
        splash.postDelayed(() -> root.removeView(splash), 10000);
        web.setWebViewClient(new WebViewClient() {
            @Override public void onPageCommitVisible(WebView v, String url) {
                splash.postDelayed(() -> root.removeView(splash), 300);
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (!r.isForMainFrame()) return false;
                String host = r.getUrl().getHost();
                return host == null || !(host.equals("thedailysicha.com") || host.endsWith(".thedailysicha.com"));
            }
        });
        getWindow().getDecorView().getViewTreeObserver().addOnPreDrawListener(() -> {
            View bar = findViewById(getResources().getIdentifier("decor_menu_bar", "id", "android"));
            if (bar != null) bar.setVisibility(View.GONE);
            return true;
        });
        web.loadUrl("https://thedailysicha.com/");
        web.requestFocus();
    }

    @Override public void onWindowFocusChanged(boolean has) {
        super.onWindowFocusChanged(has);
        WindowInsetsController bars = getWindow().getInsetsController();
        if (bars != null) bars.hide(WindowInsets.Type.navigationBars());
    }

    @Override public boolean onCreatePanelMenu(int id, Menu menu) { return false; }

    @Override public boolean dispatchKeyEvent(KeyEvent e) {
        int k = e.getKeyCode();
        if (k != KeyEvent.KEYCODE_2 && k != KeyEvent.KEYCODE_8 && k != KeyEvent.KEYCODE_5)
            return super.dispatchKeyEvent(e);
        if (e.getAction() == KeyEvent.ACTION_DOWN) {
            if (k == KeyEvent.KEYCODE_2) web.pageUp(false);
            else if (k == KeyEvent.KEYCODE_8) web.pageDown(false);
            else web.reload();
        }
        return true;
    }

    @Override public void onBackPressed() {
        if (web.canGoBack()) web.goBack(); else super.onBackPressed();
    }
}