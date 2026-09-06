import { serve } from "https://deno.land/std@0.131.0/http/server.ts"

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')

serve(async (req) => {
  try {
    const payload = await req.json()
    const record = payload.record // The newly updated completion row (when approved_by_admin = true)

    // Trigger only when approved and certificate is issued
    if (!record.approved_by_admin || !record.certificate_issued) {
      return new Response(JSON.stringify({ ok: true, message: "Skipping — not approved yet" }), { status: 200 })
    }

    const startClean = new Date(record.start_date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
    const endClean = new Date(record.end_date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
    const issuedClean = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })

    // Build the email body combining the COMPLETION LETTER and the COMPLETION CERTIFICATE
    const htmlContent = `
      <div style="font-family: 'Inter', Arial, sans-serif; max-width: 650px; margin: 0 auto; color: #1e293b; background-color: #f8fafc; padding: 20px;">
        <head>
          <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
        </head>

        <!-- ==================== SECTION 1: COMPLETION LETTER ==================== -->
        <div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 40px; margin-bottom: 30px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
          <!-- Letterhead Header -->
          <table style="width: 100%; border-bottom: 2px solid #e2e8f0; padding-bottom: 15px; margin-bottom: 30px;">
            <tr>
              <td style="vertical-align: middle;">
                <table border="0" cellspacing="0" cellpadding="0">
                  <tr>
                    <td style="vertical-align: middle; padding-right: 8px;">
                      <img src="https://studio.theplotarmour.xyz/logo-mark-black.png" alt="PlotArmour Logo" style="height: 24px; width: auto; display: block;" />
                    </td>
                    <td style="vertical-align: middle;">
                      <span style="font-size: 20px; font-weight: 700; letter-spacing: -0.01em; color: #000000; font-family: 'Inter Tight', Arial, sans-serif; line-height: 1;">PLOTARMOUR</span>
                    </td>
                  </tr>
                </table>
              </td>
              <td style="text-align: right; font-size: 11px; line-height: 1.4; color: #64748b; font-family: 'Inter', Arial, sans-serif;">
                <strong>PlotArmour Studio</strong><br />
                studio.theplotarmour.xyz<br />
                team@theplotarmour.xyz
              </td>
            </tr>
          </table>

          <!-- Title -->
          <h2 style="text-align: center; margin-bottom: 30px; letter-spacing: 0.5px; color: #0f172a; font-family: 'Inter Tight', Arial, sans-serif; font-size: 18px;">Internship completion letter</h2>

          <p style="font-size: 13px; color: #334155; margin: 0 0 5px 0;"><strong>Reference No:</strong> ${record.reference_no}</p>
          <p style="font-size: 13px; color: #334155; margin: 0 0 25px 0;"><strong>Date:</strong> ${issuedClean}</p>

          <p style="color: #334155; line-height: 1.6;">Dear ${record.full_name},</p>
          <p style="color: #334155; line-height: 1.6;">This is to formally acknowledge that you have successfully completed your internship with PlotArmour Studio.</p>

          <!-- Details Box -->
          <table style="width: 100%; margin: 20px 0; border-collapse: collapse; font-size: 13.5px;">
            <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold; width: 180px; color: #475569;">Position:</td><td style="color: #0f172a;">${record.position}</td></tr>
            <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold; color: #475569;">Department:</td><td style="color: #0f172a;">${record.department}</td></tr>
            <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold; color: #475569;">Internship Duration:</td><td style="color: #0f172a;">${startClean} – ${endClean}</td></tr>
            <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold; color: #475569;">Reporting To:</td><td style="color: #0f172a;">Divyom Sharma, Founder</td></tr>
            <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold; color: #475569;">Stipend:</td><td style="color: #0f172a;">Unpaid (Performance-Based Opportunity)</td></tr>
          </table>

          <p style="line-height: 1.6; color: #334155;">During your tenure with us, you were actively involved in contributing to projects within the ${record.department} division. Your responsibilities included executing assigned tasks, maintaining workflow discipline, and contributing towards structured development and brand-driven outputs.</p>

          <p style="line-height: 1.6; color: #334155;"><strong>Based on your submission, your work included:</strong><br />
          <span style="color: #475569; font-size: 13.5px;">${record.work_done}</span></p>

          <p style="line-height: 1.6; color: #334155;"><strong>Key Contributions:</strong><br />
          <span style="color: #475569; font-size: 13.5px;">${record.contributions}</span></p>

          <p style="line-height: 1.6; color: #334155;"><strong>Throughout the internship, you demonstrated engagement in learning and applying:</strong><br />
          <span style="color: #475569; font-size: 13.5px;">${record.skills_learned}</span></p>

          <p style="line-height: 1.6; color: #334155;">We appreciate your efforts, professionalism, and commitment during your time with PlotArmour Studio. Your contributions have been a valuable part of our ongoing projects and internal growth.</p>

          <p style="font-size: 12px; color: #64748b; line-height: 1.5; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; margin: 25px 0;">
            <strong>Please note:</strong> All work, systems, designs, code, content, and intellectual property created during your internship remain the exclusive property of PlotArmour Studio, as per the agreement signed at the commencement of your internship.
          </p>

          <!-- Letter Signatures -->
          <table style="width: 100%; margin-top: 30px; border-top: 1px solid #e2e8f0; padding-top: 20px;">
            <tr>
              <td>
                <p style="font-size: 12px; color: #64748b; margin: 0;">For PlotArmour</p>
                <img src="https://studio.theplotarmour.xyz/signature.png" alt="Divyom Sharma Signature" style="height: 45px; margin: 10px 0; display: block;" />
                <p style="font-size: 13px; font-weight: bold; margin: 0; color: #0f172a;">Divyom Sharma</p>
                <p style="font-size: 11px; color: #64748b; margin: 0;">Founder & Managing Director</p>
              </td>
            </tr>
          </table>
        </div>

        <!-- ==================== SECTION 2: COMPLETION CERTIFICATE ==================== -->
        <div style="background-color: #050505; border: 2px solid #1a1a1a; border-radius: 8px; padding: 45px; text-align: center; color: #fafafa; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);">
          <!-- Logo -->
          <img src="https://studio.theplotarmour.xyz/logo-mark-black.png" alt="PlotArmour Logo" style="height: 36px; width: auto; margin-bottom: 25px;" />
          
          <h1 style="font-family: 'Inter Tight', Arial, sans-serif; font-size: 22px; font-weight: 700; letter-spacing: 2px; color: #fafafa; margin: 0 0 10px 0;">PLOTARMOUR</h1>
          
          <h2 style="font-family: 'Inter Tight', Arial, sans-serif; font-size: 15px; font-weight: 600; letter-spacing: 3px; color: #a1a1a1; margin: 0 0 40px 0; text-transform: uppercase;">INTERNSHIP COMPLETION CERTIFICATE</h2>
          
          <p style="font-size: 14px; color: #a1a1a1; margin: 0 0 15px 0; font-style: italic;">This is to certify that</p>
          
          <h3 style="font-family: 'Inter Tight', Arial, sans-serif; font-size: 24px; font-weight: 700; color: #ffffff; margin: 0 0 25px 0;">${record.full_name}</h3>
          
          <p style="font-size: 14.5px; color: #c2c8d0; line-height: 1.7; max-width: 500px; margin: 0 auto 35px auto;">
            has successfully completed their internship with <strong>PlotArmour Studio</strong> as a <strong>${record.position}</strong> from <strong>${startClean}</strong> to <strong>${endClean}</strong>.
          </p>
          
          <p style="font-size: 13.5px; color: #a1a1a1; line-height: 1.6; max-width: 480px; margin: 0 auto 40px auto; font-style: italic;">
            During this period, the intern demonstrated dedication, creativity, and professionalism while contributing to various projects. Their performance has been commendable.
          </p>
          
          <p style="font-size: 13.5px; color: #ffffff; margin-bottom: 45px;">We wish them success in all future endeavors.</p>
          
          <table style="width: 100%; border-top: 1px solid #1a1a1a; padding-top: 25px;">
            <tr>
              <td style="width: 50%; text-align: left; vertical-align: top;">
                <p style="font-size: 11px; color: #a1a1a1; margin: 0 0 5px 0;">Verification ID</p>
                <strong style="font-family: monospace; font-size: 13px; color: #fafafa;">${record.reference_no}</strong>
              </td>
              <td style="width: 50%; text-align: right; vertical-align: top;">
                <p style="font-size: 11px; color: #a1a1a1; margin: 0 0 5px 0;">For PlotArmour Studio</p>
                <img src="https://studio.theplotarmour.xyz/signature.png" alt="Signature" style="height: 35px; margin: 5px 0; display: inline-block;" />
                <p style="font-size: 12px; font-weight: bold; margin: 0; color: #fafafa;">Divyom Sharma</p>
                <p style="font-size: 10px; color: #a1a1a1; margin: 0;">Founder & Managing Director</p>
              </td>
            </tr>
          </table>
        </div>

        <!-- Footer -->
        <p style="margin-top: 20px; font-size: 10px; line-height: 1.5; color: #94a3b8; text-align: center;">
          PlotArmour Studio · 31/44, Gali No. 1, Bhikam Singh Colony, Block 17, Vishwas Nagar, Shahdara, New Delhi, Delhi 110014, India · +91 8744069597<br />
          You're receiving this because you completed a PlotArmour Studio internship.
          <a href="mailto:team@theplotarmour.xyz?subject=unsubscribe" style="color: #94a3b8;">Unsubscribe</a>
        </p>
      </div>
    `

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'PlotArmour Careers <careers@theplotarmour.xyz>',
        to: record.email,
        cc: 'theplotarmour@gmail.com',
        subject: `Internship Completion Certificate — ${record.full_name} (${record.reference_no})`,
        html: htmlContent,
        text: `Internship completion letter\n\nReference No: ${record.reference_no}\nDate: ${issuedClean}\n\nDear ${record.full_name},\n\nThis is to formally acknowledge that you have successfully completed your internship with PlotArmour Studio.\n\nPosition: ${record.position}\nDepartment: ${record.department}\nInternship Duration: ${startClean} – ${endClean}\n\nWork done: ${record.work_done}\nKey contributions: ${record.contributions}\nSkills learned: ${record.skills_learned}\n\nVerification ID: ${record.reference_no}\n\nFor PlotArmour\nDivyom Sharma\nFounder & Managing Director\n\nPlotArmour Studio · 31/44, Gali No. 1, Bhikam Singh Colony, Block 17, Vishwas Nagar, Shahdara, New Delhi, Delhi 110014, India · +91 8744069597\nUnsubscribe: mailto:team@theplotarmour.xyz?subject=unsubscribe`,
        headers: {
          'List-Unsubscribe': '<mailto:team@theplotarmour.xyz?subject=unsubscribe>',
          'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
        },
      }),
    })

    const resData = await response.json()
    return new Response(JSON.stringify(resData), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
})
