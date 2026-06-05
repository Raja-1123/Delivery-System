import tempfile
import git


class GitHubService:

    @staticmethod
    def clone_repository(repo_url):

        temp_dir = tempfile.mkdtemp()

        git.Repo.clone_from(
            repo_url,
            temp_dir
        )

        return temp_dir