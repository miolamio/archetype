export function Footer() {
  return (
    <footer className="border-t py-6 mt-auto">
      <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
        Made with ♥ by Automatica (
        <a 
          href="https://t.me/aiwizards" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors"
        >
          @aiwizards
        </a>
        )
      </div>
    </footer>
  );
}
