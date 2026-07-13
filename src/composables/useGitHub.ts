import { computed, ref } from 'vue'
import { langColors, mockGhRepos, mockGhUser } from '@/data/githubMock'

export interface GhRepo {
  name: string
  description: string | null
  stargazers_count: number
  forks_count: number
  language: string | null
  html_url: string
}

export interface GhUser {
  public_repos: number
  followers: number
  following: number
}

const ghUser = ref<GhUser | null>(null)
const ghRepos = ref<GhRepo[]>([])
const loaded = ref(false)
let fetching = false

export function useGitHub() {
  const isMockData = computed(() => !ghUser.value || ghRepos.value.length === 0)

  const displayUser = computed<GhUser>(() => ghUser.value ?? { ...mockGhUser })

  const displayRepos = computed<GhRepo[]>(() =>
    ghRepos.value.length > 0
      ? ghRepos.value
      : (mockGhRepos as unknown as GhRepo[]),
  )

  const ghRepoCount = computed(() => displayUser.value.public_repos)
  const ghFollowers = computed(() => displayUser.value.followers)

  const topLangs = computed(() => {
    const lc: Record<string, number> = {}
    displayRepos.value.forEach((r) => {
      if (r.language) lc[r.language] = (lc[r.language] || 0) + 1
    })
    const total = Object.values(lc).reduce((a, b) => a + b, 0) || 1
    return Object.entries(lc)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([lang, c]) => ({
        lang,
        pct: Math.round((c / total) * 100),
        color: langColors[lang] || '#888',
      }))
  })

  async function fetchGitHub() {
    if (fetching || loaded.value) return
    fetching = true
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch('https://api.github.com/users/sirioneto-bling'),
        fetch(
          'https://api.github.com/users/sirioneto-bling/repos?sort=updated&per_page=6&type=public',
        ),
      ])
      if (userRes.ok) {
        const u = await userRes.json()
        if (u && u.public_repos !== undefined) {
          ghUser.value = {
            public_repos: u.public_repos,
            followers: u.followers,
            following: u.following,
          }
        }
      }
      if (reposRes.ok) {
        const repos = await reposRes.json()
        if (Array.isArray(repos)) {
          ghRepos.value = repos.slice(0, 6).map((r: GhRepo) => ({
            name: r.name,
            description: r.description,
            stargazers_count: r.stargazers_count,
            forks_count: r.forks_count,
            language: r.language,
            html_url: r.html_url,
          }))
        }
      }
    } catch {
      // mock fallback
    } finally {
      loaded.value = true
      fetching = false
    }
  }

  void fetchGitHub()

  return {
    loaded,
    isMockData,
    displayRepos,
    ghRepoCount,
    ghFollowers,
    topLangs,
    fetchGitHub,
  }
}
