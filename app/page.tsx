export default function StayLockedLandingPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-orange-500/40">
      <div className="mx-auto max-w-6xl px-6 pt-6">
        <h1 className="text-3xl md:text-4xl font-extrabold text-orange-600 tracking-tight">
          Stay<span className="text-white">Locked</span>
        </h1>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 inline-block rounded-full border border-orange-500/40 px-3 py-1 text-sm text-white/70">
              Train • Eat • Connect
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              StayLocked — the fitness app that brings lifting, calories, and community together.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/70">
              Track your workouts, log your calories, and connect with other gym-goers in one place.
              Stay accountable with your friends, build stronger gym groups, and make fitness more social.
              Built for people who actually lift.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#waitlist"
                className="rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-500"
              >
                Join the waitlist
              </a>
              <a
                href="#features"
                className="rounded-2xl border border-orange-500/40 px-6 py-3 font-semibold text-white transition hover:bg-orange-500/10"
              >
                See features
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-orange-500/20 bg-white/5 p-6 shadow-2xl">
            <div className="rounded-2xl bg-zinc-900 p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-white/60">Today</span>
                <span className="rounded-full bg-green-500/20 px-3 py-1 text-sm text-green-300">
                  2 goals hit
                </span>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl bg-white/5 p-4 border border-green-500/20">
                  <p className="text-sm text-white/60">Lifting</p>
                  <p className="mt-1 text-xl font-semibold">Push Day</p>
                  <p className="mt-1 text-white/70">Bench 225 × 5 • 4 total sets</p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4 border border-green-500/20">
                  <p className="text-sm text-white/60">Calories</p>
                  <p className="mt-1 text-xl font-semibold">2,570 / 2,600</p>
                  <p className="mt-1 text-white/70">Protein: 205g / 200g</p>
                </div>

                <div className="rounded-2xl bg-white/5 p-4 border border-red-500/40">
                  <p className="text-sm text-white/60">Community</p>
                  <p className="mt-1 text-xl font-semibold">Gold's Venice - Morning Crew</p>
                  <p className="mt-1 text-red-300">Not hit • Friends inactive this week</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-3xl font-bold md:text-4xl">Everything in one place.</h2>
          <p className="mt-3 text-white/70">
            Start with the core features first, then grow into the full vision.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-orange-500/20 bg-white/5 p-6">
            <h3 className="text-xl font-semibold">Lift Tracking</h3>
            <p className="mt-3 text-white/70">
              Log workouts, save your history, and keep your progress simple and easy to view.
            </p>
          </div>

          <div className="rounded-3xl border border-orange-500/20 bg-white/5 p-6">
            <h3 className="text-xl font-semibold">Calorie Tracking</h3>
            <p className="mt-3 text-white/70">
              Track calories and protein fast, with room to add AI meal photo logging later.
            </p>
          </div>

          <div className="rounded-3xl border border-orange-500/20 bg-white/5 p-6">
            <h3 className="text-xl font-semibold">Gym Community</h3>
            <p className="mt-3 text-white/70">
              Join gym groups, stay accountable with friends, and build a real local lifting community
              where people actually motivate each other.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-orange-500/20 to-black p-8 md:p-12">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-3xl font-bold md:text-4xl">Built for lifters, not just steps.</h2>
              <p className="mt-4 text-white/70">
                Most fitness apps split your progress across too many places. This brings your training,
                nutrition, and people together so you can stay on track, push your friends, and build a
                gym community that feels competitive and friendly at the same time.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-black/30 p-5">
                <p className="text-3xl font-bold">3</p>
                <p className="mt-2 text-white/70">core tabs to start</p>
              </div>
              <div className="rounded-2xl bg-black/30 p-5">
                <p className="text-3xl font-bold">1</p>
                <p className="mt-2 text-white/70">place for your fitness life</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="waitlist" className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h2 className="text-3xl font-bold md:text-4xl">Be first when it launches.</h2>
        <p className="mx-auto mt-4 max-w-xl text-white/70">
          Join the waitlist to follow development, get early access when the first version is ready,
          and be part of building a more connected gym community from the start.
        </p>

        <form className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 rounded-2xl border border-orange-500/20 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none"
          />
          <button
            type="submit"
            className="rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-500"
          >
            Join waitlist
          </button>
        </form>
      </section>
    </div>
  );
}
