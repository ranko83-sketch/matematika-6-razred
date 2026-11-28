using System;
using System.Drawing;
using System.IO;
using System.Threading;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace MatematikaZaNadju
{
    static class Program
    {
        private static Mutex _singleInstanceMutex;

        [STAThread]
        static void Main()
        {
            bool createdNew;
            _singleInstanceMutex = new Mutex(true, "Local\\MatematikaZaNadju_SingleInstance_v1", out createdNew);
            if (!createdNew)
            {
                MessageBox.Show(
                    "Апликација 'Математика са Нађом' је већ отворена!",
                    "Математика са Нађом",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information
                );
                return;
            }

            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            try { SetProcessDPIAware(); } catch { }

            Application.Run(new MainForm());
        }

        [System.Runtime.InteropServices.DllImport("user32.dll")]
        private static extern bool SetProcessDPIAware();
    }

    public class MainForm : Form
    {
        private WebView2 _webView;
        private Label _loadingLabel;
        private string _contentRoot;
        private string _dataRoot;
        private bool _isFullscreen = true;

        public MainForm()
        {
            Text = "Математика са Нађом · 6. разред (Геометрија и Рачун)";
            BackColor = Color.FromArgb(243, 244, 255);
            KeyPreview = true;
            WindowState = FormWindowState.Maximized;
            FormBorderStyle = FormBorderStyle.None;
            Bounds = Screen.PrimaryScreen.Bounds;

            string baseDir = AppDomain.CurrentDomain.BaseDirectory;
            _contentRoot = FindContentRoot(baseDir);

            _dataRoot = Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                "MatematikaZaNadju"
            );
            Directory.CreateDirectory(_dataRoot);

            _loadingLabel = new Label
            {
                Text = "📐 Учитавање интерактивног кабинета Математике за Нађу...",
                Font = new Font("Segoe UI", 16F, FontStyle.Bold),
                ForeColor = Color.FromArgb(55, 48, 163),
                AutoSize = false,
                TextAlign = ContentAlignment.MiddleCenter,
                Dock = DockStyle.Fill
            };
            Controls.Add(_loadingLabel);

            _webView = new WebView2
            {
                Dock = DockStyle.Fill,
                DefaultBackgroundColor = Color.FromArgb(243, 244, 255)
            };
            Controls.Add(_webView);

            KeyDown += MainForm_KeyDown;
            Load += MainForm_Load;
        }

        private string FindContentRoot(string baseDir)
        {
            if (File.Exists(Path.Combine(baseDir, "index.html"))) return baseDir;
            DirectoryInfo dir = new DirectoryInfo(baseDir);
            for (int i = 0; i < 4 && dir != null; i++)
            {
                if (File.Exists(Path.Combine(dir.FullName, "index.html"))) return dir.FullName;
                dir = dir.Parent;
            }
            return baseDir;
        }

        private async void MainForm_Load(object sender, EventArgs e)
        {
            try
            {
                var envOptions = new CoreWebView2EnvironmentOptions("--autoplay-policy=no-user-gesture-required");
                string userDataFolder = Path.Combine(_dataRoot, "WebView2Cache");
                var env = await CoreWebView2Environment.CreateAsync(null, userDataFolder, envOptions);
                await _webView.EnsureCoreWebView2Async(env);

                var settings = _webView.CoreWebView2.Settings;
                settings.AreDefaultContextMenusEnabled = false;
                settings.AreDevToolsEnabled = true;
                settings.IsStatusBarEnabled = false;
                settings.IsZoomControlEnabled = true;
                settings.AreHostObjectsAllowed = false;

                _webView.CoreWebView2.SetVirtualHostNameToFolderMapping(
                    "nadja.matematika",
                    _contentRoot,
                    CoreWebView2HostResourceAccessKind.Allow
                );

                _webView.CoreWebView2.WebMessageReceived += CoreWebView2_WebMessageReceived;
                _webView.CoreWebView2.NavigationCompleted += (s, args) =>
                {
                    if (_loadingLabel != null) _loadingLabel.Visible = false;
                    _webView.BringToFront();
                };

                _webView.CoreWebView2.Navigate("https://nadja.matematika/index.html?v=native");
            }
            catch (Exception ex)
            {
                MessageBox.Show(
                    "Грешка при покретању WebView2 прозора:\n" + ex.Message +
                    "\n\nПровери да ли је инсталиран Microsoft Edge WebView2 Runtime.",
                    "Математика са Нађом",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
                Close();
            }
        }

        private void CoreWebView2_WebMessageReceived(object sender, CoreWebView2WebMessageReceivedEventArgs e)
        {
            try
            {
                string msg = e.TryGetWebMessageAsString();
                if (msg == "toggleFullscreen") ToggleFullscreen();
                else if (msg == "exitApp") Close();
            }
            catch { }
        }

        private void MainForm_KeyDown(object sender, KeyEventArgs e)
        {
            if (e.KeyCode == Keys.F11) { ToggleFullscreen(); e.Handled = true; }
            else if (e.KeyCode == Keys.Escape && _isFullscreen) { ToggleFullscreen(); e.Handled = true; }
        }

        private void ToggleFullscreen()
        {
            _isFullscreen = !_isFullscreen;
            if (_isFullscreen)
            {
                FormBorderStyle = FormBorderStyle.None;
                WindowState = FormWindowState.Normal;
                Bounds = Screen.FromControl(this).Bounds;
            }
            else
            {
                FormBorderStyle = FormBorderStyle.Sizable;
                WindowState = FormWindowState.Maximized;
            }
        }

        protected override void OnFormClosed(FormClosedEventArgs e)
        {
            try { if (_webView != null) _webView.Dispose(); } catch { }
            base.OnFormClosed(e);
        }
    }
}
