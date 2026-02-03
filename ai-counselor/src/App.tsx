import Hero from './components/Hero';
import AITool from './components/AITool';
import Programs from './components/Programs';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-iron-purple via-purple-900 to-iron-purple">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNENEFGMzciIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDEzNGg4djhsLTggOC04LTh2LThoOHYtMTZoMTZ2OGgtOHY4em0wLTE0NHY4aDh2OGgtOHY4aC04di04aC04di04aDh2LThoOHptOCAxMzJ2OGgtOHY4aC04di04aDh2LThoOHYtOGg4djhoLTh6bTAtMTQ0aDh2OGgtOHYtOHptMCAxNmg4djhoLTh2LTh6bTggMTZoOHY4aC04di04em0wIDE2aDh2OGgtOHYtOHptMCAxNmg4djhoLTh2LTh6bTAgMTZoOHY4aC04di04em0wIDE2aDh2OGgtOHYtOHptMCAxNmg4djhoLTh2LTh6bTAgMTZoOHY4aC04di04em0wIDE2aDh2OGgtOHYtOHptLTE2IDBoOHY4aC04di04em0tMTYgMGg4djhoLTh2LTh6bS0xNiAwaDh2OGgtOHYtOHptLTE2IDBoOHY4aC04di04em0tMTYgMGg4djhoLTh2LTh6bS0xNiAwaDh2OGgtOHYtOHptLTE2IDBoOHY4aC04di04em0xMjgtOGgtOHYtOGg4djh6bTAgMTZoLTh2LThoOHY4em0wIDE2aC04di04aDh2OHptMCAxNmgtOHYtOGg4djh6bTAgMTZoLTh2LThoOHY4em0wIDE2aC04di04aDh2OHptMCAxNmgtOHYtOGg4djh6bS0xMjggMGg4djhoLTh2LTh6bTAgMTZoOHY4aC04di04em0wIDE2aDh2OGgtOHYtOHptMCAxNmg4djhoLTh2LTh6bTAgMTZoOHY4aC04di04em0wIDE2aDh2OGgtOHYtOHptMCAxNmg4djhoLTh2LTh6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />

      <Hero />
      <AITool />
      <Programs />
      <Footer />
    </div>
  );
}

export default App;
