// src/App.jsx
import './styles/globals.css'

function App() {
  return (
    <>
      <main>
        <section className="top-section">
          <img src="/images/logo-dark.svg" alt="Digitalbank logo" />
          <svg
            className="svg"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </section>

        <section className="desktop01">
          <section className="container1">
            <img src="/images/bg-intro-mobile.svg" className="img1" alt="" />
            <img src="/images/bg-intro-desktop.svg" className="img3" alt="" />
            <img src="/images/image-mockups.png" className="img2" alt="App mockups" />
          </section>

          <section className="section-one">
            <section className="h1">
              Next Generation <br /> Digital Banking
            </section>
            <p className="text">
              Take your financial life online. Your Digitalbank account will be a one-stop-shop
              for spending, saving, budgeting, investing, and much more.
            </p>
            <div className="container">
              <h3 className="box1">Request Invite</h3>
            </div>
          </section>
        </section>

        <div className="break-bg">
          <div className="break-2">
            <section className="break-1">
              <section className="flex-1">
                <section className="Why-Digitalbank">
                  <div className="h2">
                    Why choose <br /> Digitalbank?
                  </div>
                  <p className="text">
                    We leverage Open Banking to turn your bank account into your financial hub.
                    <br />
                    Control your finances like never before.
                  </p>

                  <div className="why-list">
                    <div className="why">
                      <div className="img0">
                        <img src="/images/icon-online.svg" alt="Online Banking" />
                      </div>
                      <p className="text0">Online Banking</p>
                      <p className="text1">
                        Our modern web and mobile applications allow you to keep track of your
                        finances wherever you are in the world.
                      </p>
                    </div>

                    <div className="why">
                      <div className="img0">
                        <img src="/images/icon-budgeting.svg" alt="Simple Budgeting" />
                      </div>
                      <p className="text0">Simple Budgeting</p>
                      <p className="text1">
                        See exactly where your money goes each month. Receive notifications when
                        you’re close to hitting your limits.
                      </p>
                    </div>

                    <div className="why">
                      <div className="img0">
                        <img src="/images/icon-onboarding.svg" alt="Fast Onboarding" />
                      </div>
                      <p className="text0">Fast Onboarding</p>
                      <p className="text1">
                        We don’t do branches. Open your account in minutes online and start taking
                        control of your finances right away.
                      </p>
                    </div>

                    <div className="why">
                      <div className="img0">
                        <img src="/images/icon-api.svg" alt="Open API" />
                      </div>
                      <p className="text0">Open API</p>
                      <p className="text1">
                        Manage your savings, investments, pension, and much more from one account.
                        Tracking your money has never been easier.
                      </p>
                    </div>
                  </div>
                </section>
              </section>

              <section className="section-two">
                <div className="articles">
                  <div className="h2" style={{ paddingBottom: '10px' }}>
                    Latest Articles
                  </div>

                  <div className="cards">
                    <div className="card">
                      <div className="container2">
                        <div className="art-img">
                          <img
                            src="/images/image-currency.jpg"
                            alt="Currency"
                            className="img"
                          />
                        </div>
                      </div>
                      <div className="art-variant">
                        <p className="publisher">By Claire Robinson</p>
                        <p className="txt">
                          Receive money in any currency with no fees
                        </p>
                        <p className="txt2">
                          The world is getting smaller and we’re becoming more mobile. So why should
                          you be forced to only receive money in a single …
                        </p>
                      </div>
                    </div>

                    <div className="card">
                      <div className="container2">
                        <div className="art-img">
                          <img
                            src="/images/image-restaurant.jpg"
                            alt="Restaurant"
                            className="img"
                          />
                        </div>
                      </div>
                      <div className="art-variant">
                        <p className="publisher">By Wilson Hutton</p>
                        <p className="txt">
                          Treat yourself without worrying about money
                        </p>
                        <p className="txt2">
                          Our simple budgeting feature allows you to separate out your spending and
                          set realistic limits each month. That means you …
                        </p>
                      </div>
                    </div>

                    <div className="card">
                      <div className="container2">
                        <div className="art-img">
                          <img
                            src="/images/image-plane.jpg"
                            alt="Airplane"
                            className="img"
                          />
                        </div>
                      </div>
                      <div className="art-variant">
                        <p className="publisher">By Wilson Hutton</p>
                        <p className="txt">
                          Take your Digitalbank card wherever you go
                        </p>
                        <p className="txt2">
                          We want you to enjoy your travels. This is why we don’t charge any fees on
                          purchases while you’re abroad. We’ll even show you …
                        </p>
                      </div>
                    </div>

                    <div className="card">
                      <div className="container2">
                        <div className="art-img">
                          <img
                            src="/images/image-confetti.jpg"
                            alt="Confetti"
                            className="img"
                          />
                        </div>
                      </div>
                      <div className="art-variant">
                        <p className="publisher">By Claire Robinson</p>
                        <p className="txt">
                          Our invite-only Beta accounts are now live!
                        </p>
                        <p className="txt2">
                          Our invite-only Beta accounts are now live! After a lot of hard work by
                          the whole team, we’re excited to launch our closed beta. It’s easy to
                          request an invite through the site ...
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section className="section-three">
                <div className="logo-dark">
                  <img src="/images/logo-light.svg" alt="Digitalbank logo" />
                </div>

                <div className="mini-img">
                  <img src="/images/icon-facebook.svg" className="mini" alt="Facebook" />
                  <img src="/images/icon-youtube.svg" className="mini" alt="YouTube" />
                  <img src="/images/icon-twitter.svg" className="mini" alt="Twitter" />
                  <img src="/images/icon-pinterest.svg" className="mini" alt="Pinterest" />
                  <img src="/images/icon-instagram.svg" className="mini" alt="Instagram" />
                </div>

                <div className="detail-section">
                  <p>About Us</p>
                  <p>Contact</p>
                  <p>Blog</p>
                  <p>Careers</p>
                  <p>Support</p>
                  <p>Privacy Policy</p>
                </div>

                <div className="container">
                  <h3 className="box1">Request Invite</h3>
                </div>

                <p className="detail-section">
                  © Digitalbank. All Rights Reserved
                </p>
              </section>

              <div
                className="attribution"
                style={{ backgroundColor: 'hsl(233, 8%, 62%)' }}
              >
                Challenge by{' '}
                <a
                  href="https://www.frontendmentor.io?ref=challenge"
                  target="_blank"
                  rel="noreferrer"
                >
                  Frontend Mentor
                </a>
                . Coded by <a href="omeiza-ux">omeiza-ux</a>.
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  )
}

export default App
