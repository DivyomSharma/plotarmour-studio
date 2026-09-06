import { serve } from "https://deno.land/std@0.131.0/http/server.ts"

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')

// Where the intern signs. Update if the public host changes.
const AGREEMENT_URL = 'https://studio.theplotarmour.xyz/intern/agreement'

serve(async (req) => {
  try {
    const payload = await req.json()
    const record = payload.record          // application row after the update
    const old = payload.old_record ?? {}    // row before the update (UPDATE events)

    // Only email on the transition INTO "offered" (the approval state). This
    // guards against re-sends on unrelated edits and on the initial insert.
    if (record?.status !== 'offered' || old?.status === 'offered') {
      return new Response(
        JSON.stringify({ skipped: true, reason: 'not an approval transition' }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      )
    }

    const shortRef = `PA-APP-${String(record.id ?? '').replace(/-/g, '').slice(0, 6).toUpperCase()}`

    const htmlContent = `
      <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #1e293b; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px;">
        <head>
          <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
        </head>

        <!-- Letterhead Header -->
        <table style="width: 100%; border-bottom: 2px solid #e2e8f0; padding-bottom: 15px;">
          <tr>
            <td style="vertical-align: middle;">
              <table border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="vertical-align: middle; padding-right: 8px;">
                    <img src="https://studio.theplotarmour.xyz/logo-mark-black.png" alt="PlotArmour Logo" style="height: 24px; width: auto; display: block; border: none;" />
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
        <h2 style="text-align: center; margin-top: 30px; letter-spacing: 0.5px; color: #0f172a; font-family: 'Inter Tight', Arial, sans-serif;">Application update</h2>

        <p style="font-size: 13px; color: #334155;"><strong>Reference No:</strong> ${shortRef}</p>

        <p style="margin-top: 20px; color: #334155;">Dear ${record.name},</p>
        <p style="line-height: 1.6; color: #334155;">
          After reviewing your application for the
          <strong>${record.track}</strong> track, we'd like to move you forward with an
          internship offer at <strong>PlotArmour Studio</strong>.
        </p>
        <p style="line-height: 1.6; color: #334155;">
          To accept, please review and digitally sign your internship agreement. As soon as you sign,
          your official Internship Offer Letter is compiled and emailed to you automatically.
        </p>

        <!-- CTA -->
        <table style="margin: 28px 0;">
          <tr>
            <td style="border-radius: 8px; background-color: #0f172a;">
              <a href="${AGREEMENT_URL}" target="_blank" style="display: inline-block; padding: 12px 22px; font-size: 14px; font-weight: 600; color: #ffffff; text-decoration: none; font-family: 'Inter', Arial, sans-serif;">
                Review your agreement
              </a>
            </td>
          </tr>
        </table>

        <p style="font-size: 12px; color: #64748b; line-height: 1.5;">
          If the button does not work, paste this link into your browser:<br />
          <a href="${AGREEMENT_URL}" style="color: #334155;">${AGREEMENT_URL}</a>
        </p>

        <!-- Signature -->
        <table style="width: 100%; margin-top: 40px; border-top: 1px solid #e2e8f0; padding-top: 20px;">
          <tr>
            <td style="vertical-align: top;">
              <p style="font-size: 12px; color: #64748b; margin: 0;">For PlotArmour</p>
              <img src="https://studio.theplotarmour.xyz/signature.png" alt="Divyom Sharma Signature" style="height: 45px; margin: 10px 0; display: block;" />
              <p style="font-size: 13px; font-weight: bold; margin: 0; color: #0f172a;">Divyom Sharma</p>
              <p style="font-size: 11px; color: #64748b; margin: 0;">Founder & Managing Director</p>
            </td>
          </tr>
        </table>

        <!-- Footer -->
        <p style="margin-top: 24px; font-size: 10px; line-height: 1.5; color: #94a3b8; text-align: center;">
          PlotArmour Studio · 31/44, Gali No. 1, Bhikam Singh Colony, Block 17, Vishwas Nagar, Shahdara, New Delhi, Delhi 110014, India · +91 8744069597<br />
          You're receiving this because you applied to a PlotArmour Studio internship.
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
        subject: `Your PlotArmour Studio internship — next step (${record.name})`,
        html: htmlContent,
        text: `Application update\n\nReference No: ${shortRef}\n\nDear ${record.name},\n\nAfter reviewing your application for the ${record.track} track, we'd like to move you forward with an internship offer at PlotArmour Studio.\n\nTo accept, review and digitally sign your internship agreement: ${AGREEMENT_URL}\n\nFor PlotArmour\nDivyom Sharma\nFounder & Managing Director\n\nPlotArmour Studio · 31/44, Gali No. 1, Bhikam Singh Colony, Block 17, Vishwas Nagar, Shahdara, New Delhi, Delhi 110014, India · +91 8744069597\nUnsubscribe: mailto:team@theplotarmour.xyz?subject=unsubscribe`,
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
