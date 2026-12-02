"""Shared invite-request form for the informational pages.

The form opens the visitor's mail application via assets/site.js; it does not
submit an address to this static site or promise an invite was sent.
"""
from build_site import icon, MAIL


def request_form(subject: str = "Yomo invite request", plan: str = "Free",
                 button: str = "Request invite", compact: bool = False) -> str:
    h = "h-12" if compact else "h-14"
    return f"""<form class="flex flex-col sm:flex-row items-stretch gap-3 w-full" data-waitlist data-subject="{subject}" data-plan="{plan}">
        <input class="flex-1 {h} px-4 bg-surface-container-lowest text-primary placeholder:text-secondary rounded-xl font-body text-body-md border border-hairline focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" placeholder="Enter your email" type="email" required aria-label="Your email"/>
        <button class="{h} px-7 rounded-xl bg-primary-container text-on-primary font-label text-label-lg hover:bg-primary-hover transition-all shadow-[0_4px_16px_rgba(16,18,34,0.18)] hover:-translate-y-0.5 flex items-center justify-center gap-2 btn-shimmer" type="submit">
          {button}
          {icon('arrow', 'w-4 h-4', '2.2')}
        </button>
      </form>
      <p data-sent class="hidden mt-2 font-body text-body-sm text-[#047857]">Your mail app is opening with the request ready — send it and we'll reply from {MAIL}.</p>"""
