<#
.SYNOPSIS
PowerShell runner for standalone skill repository pro-deep-work-timeblocking-design.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/pro-deep-work-timeblocking-design'
)

$ErrorActionPreference = 'Stop'
$SkillId = '483'
$SkillSlug = 'pro-deep-work-timeblocking-design'
$RepoUrl = 'https://github.com/vbc-official/pro-deep-work-timeblocking-design.git'

$RequiredInputs = @(
    @{ Field = 'Weekly Working Hours & Peak Energy'; Detail = 'Standard work schedule and hours when mental clarity is highest (e.g., 8:30 AM - 12:00 PM).' },
    @{ Field = 'Fixed Recurring Meetings'; Detail = 'Non-negotiable team standups, 1:1s, and syncs across the week.' },
    @{ Field = 'Core Deep Work Deliverables'; Detail = 'Primary high-value outputs (coding, architecture, writing, analysis) and target weekly deep hours.' },
    @{ Field = 'Primary Distraction Vectors'; Detail = 'Top interruption sources (Slack/Teams notifications, phone, open-office drop-ins, news/social sites).' }
)
$Checklist = @(
    'Ideal Weekly Time-Block Template (hourly grid) tailored to fixed meetings.',
    'Multi-layer Distraction Shield setup checklist (OS, browser, phone, workspace).',
    'Team SLA & Slack status message templates for focus blocks.',
    '10-minute Daily Shutdown Ritual checklist.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Designing Time-Blocked Deep Work Schedules and Distraction Shields'
            Category = 'Career, Productivity & Creator'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
